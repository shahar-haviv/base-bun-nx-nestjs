import { Injectable } from '@nestjs/common';
import { greet } from '@base-bun-nx-nestjs/shared-lib';

@Injectable()
export class AppService {
  getData(): { message: string } {
    return { message: greet('NestJS') };
  }
}