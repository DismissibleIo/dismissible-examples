import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'An Existing Hello World Route and Service!';
  }
}
