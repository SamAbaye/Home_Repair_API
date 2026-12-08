import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { TasksModule } from './tasks/tasks.module.js';
import { TechniciansModule } from './technicians/technicians.module.js';
import { RequestsModule } from './requests/requests.module.js';
import { QuotesModule } from './quotes/quotes.module.js';
import { UploadsModule } from './uploads/uploads.module.js';
import { NotificationsModule } from './notifications/notifications.module.js';

@Module({
  imports: [UsersModule, AuthModule, TasksModule, TechniciansModule, RequestsModule, QuotesModule, UploadsModule, NotificationsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
