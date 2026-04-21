import { Module } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { DestinationsModule } from '../destinations/destinations.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [DestinationsModule, AuthModule],
  controllers: [ReportsController],
  providers: [ReportsService],
  exports: [ReportsService],
})
export class ReportsModule {}
