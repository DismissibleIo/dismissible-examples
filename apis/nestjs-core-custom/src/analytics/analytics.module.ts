import { Module } from '@nestjs/common';
import { AnalyticsHook } from './analytics.hook';
import { DatabaseRepository } from './database.repository';

@Module({
  providers: [DatabaseRepository, AnalyticsHook],
  exports: [AnalyticsHook, DatabaseRepository],
})
export class AnalyticsModule {}
