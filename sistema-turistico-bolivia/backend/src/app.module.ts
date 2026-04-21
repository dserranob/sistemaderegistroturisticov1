import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { DestinationsModule } from './modules/destinations/destinations.module';
import { ReportsModule } from './modules/reports/reports.module';
import { AccessLogsModule } from './modules/access-logs/access-logs.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    AuthModule,
    DestinationsModule,
    ReportsModule,
    AccessLogsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
