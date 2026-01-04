import { DismissibleNestFactory } from '@dismissible/nestjs-api';
import { join } from 'path';

const configPath = join(__dirname, '../config');

async function bootstrap() {
  const app = await DismissibleNestFactory.create({ configPath });
  await app.start();
}

bootstrap();
