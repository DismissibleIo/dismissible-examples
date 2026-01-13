import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { DismissibleModule } from '@dismissible/nestjs-core';
import { MemoryStorageModule } from '@dismissible/nestjs-storage';
import { PinoLogger } from './utils/logger';
import { DismissibleController } from './dismissible.controller';
import { AnalyticsModule, AnalyticsHook } from './analytics';

@Module({
  imports: [
    LoggerModule.forRoot({
      pinoHttp: {
        level: 'debug',
        transport: { target: 'pino-pretty' },
      },
    }),
    DismissibleModule.forRoot({
      imports: [AnalyticsModule],
      storage: MemoryStorageModule.forRoot(),
      logger: PinoLogger,
      hooks: [AnalyticsHook],
      controllers: [DismissibleController],
    }),
  ],
})
export class AppModule {}
