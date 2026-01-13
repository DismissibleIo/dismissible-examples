import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
import { DISMISSIBLE_LOGGER } from '@dismissible/nestjs-logger';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());
  const logger = await app.resolve(DISMISSIBLE_LOGGER);
  app.useLogger(logger);
  await app.listen(3000, '0.0.0.0');
  console.log('Application is running on: http://localhost:3000');
}
bootstrap();
