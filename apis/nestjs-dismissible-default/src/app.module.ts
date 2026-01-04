import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DismissibleModule } from '@dismissible/nestjs-core';
import { MemoryStorageModule } from '@dismissible/nestjs-storage';

@Module({
  imports: [
    DismissibleModule.forRoot({
      storage: MemoryStorageModule.forRoot(),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
