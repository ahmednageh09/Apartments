import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {

  @Get()
  getApiInfo(): { message: string; version: string; documentation: string } {
    return {
      message: 'Apartments API is running',
      version: '1.0.0',
      documentation: '/api',
    };
  }
}
