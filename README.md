# Home Repair API

A NestJS API that connects homeowners who need repairs with technicians who can quote and complete the work.

## Features

- User registration and login with bcrypt password hashing.
- Access and refresh JWTs.
- Role-based access for `HOMEOWNER`, `TECHNICIAN`, and `ADMIN`.
- Technician profiles, repair requests, quotes, and repair tasks.
- Homeowner request cancellation and quote acceptance or rejection.
- Authenticated WebSocket notifications.
- Image uploads limited by size and image type, then normalized with Sharp.
- AI-generated preliminary repair advice with timeout and upstream-error handling.
- Request IDs, request logging, request timing, validation, exception handling, Helmet, CORS, and rate limiting.
- Swagger/OpenAPI documentation.

## Requirements

- Node.js 22 or newer.
- npm.
- A Google Gemini API key for the AI repair-advice endpoint.

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
PORT=3000
FRONTEND_URL=http://localhost:3000
JWT_ACCESS_SECRET=replace-with-a-long-random-secret
JWT_REFRESH_SECRET=replace-with-a-different-long-random-secret
GOOGLE_GENERATIVE_AI_API_KEY=your-google-ai-studio-key
```

Keep `.env` private; it is excluded from Git. Use separate random values for the access and refresh secrets. If both admin variables are set, startup creates one bootstrap admin account; its password must be at least 16 characters. Public registration creates homeowners at `POST /auth/register` and technicians at `POST /auth/register/technician`; neither route can create an admin.

Start the API:

```bash
npm run start:dev
```

The REST API base URL is `http://localhost:3000/api`. Swagger UI is available at `http://localhost:3000/api/docs`.

## Main routes

All routes below are prefixed by `/api`. Protected routes require:

```http
Authorization: Bearer <accessToken>
```

| Feature | Route | Access |
| --- | --- | --- |
| Register homeowner | `POST /auth/register` | Public |
| Register technician | `POST /auth/register/technician` | Public |
| Login | `POST /auth/login` | Public |
| Refresh tokens | `POST /auth/refresh` | Refresh token |
| Logout | `POST /auth/logout` | Refresh token |
| Current user | `GET /users/me` | Authenticated |
| Technician profile | `POST /technicians/profile` | Technician |
| My technician profile | `GET /technicians/me` | Technician or admin |
| List technician profiles | `GET /technicians` | Admin |
| Create repair request | `POST /requests` | Homeowner |
| List my requests | `GET /requests/mine` | Homeowner |
| Get one of my requests | `GET /requests/:id` | Homeowner |
| Cancel my request | `PATCH /requests/:id/cancel` | Homeowner |
| List all requests | `GET /requests` | Admin |
| Submit quote | `POST /quotes/:requestId` | Technician |
| List my quotes | `GET /quotes/mine` | Technician |
| List quotes for my request | `GET /quotes/request/:requestId` | Homeowner |
| Accept quote | `PATCH /quotes/:quoteId/accept` | Homeowner |
| Reject quote | `PATCH /quotes/:quoteId/reject` | Homeowner |
| Create task from accepted quote | `POST /tasks/quotes/:quoteId` | Technician |
| List my tasks | `GET /tasks/mine` | Technician |
| List tasks for my request | `GET /tasks/request/:requestId` | Homeowner |
| Update task status | `PATCH /tasks/:taskId/status` | Assigned technician |
| List all tasks | `GET /tasks` | Admin |
| Upload an image | `POST /uploads/image` | Authenticated; multipart field `file` |
| Get repair advice | `POST /ai/repair-advice` | Homeowner or technician |

## WebSocket notifications

Connect to the Socket.IO namespace `/notifications` and pass the access token in the handshake:

```ts
io('http://localhost:3000/notifications', {
  auth: { token: accessToken },
});
```

Listen for the `notification` event. The server joins a socket to the authenticated user's room; clients cannot select another user's room.

## Data storage

The repositories are in memory for this capstone. Users, profiles, requests, quotes, and tasks are cleared when the API process restarts. Uploaded image files are saved under the local `uploads/` directory, which is excluded from Git.

## Useful commands

```bash
npm run start:dev
npm run build
npm run lint
```

