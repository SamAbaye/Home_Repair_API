import { Module } from '@nestjs/common';
import { TechniciansService } from './technicians.service.js';
import { TechniciansController } from './technicians.controller.js';

@Module({
  providers: [TechniciansService],
  controllers: [TechniciansController]
})
export class TechniciansModule {}
