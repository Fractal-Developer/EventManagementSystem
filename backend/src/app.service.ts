import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getEvents(): string {
    return 'Events endpoint is working!';
  }

  getEventsId(id: string): string {
    return `Events endpoint is working! ID: ${id}`;
  }

  login(dto: {email: string, password: string}): string {
    return `Login endpoint is working! Email: ${dto.email}`;
  }

  register(dto: {name: string, email: string, password: string}): string {
    return `Register endpoint is working! Name: ${dto.name}, Email: ${dto.email}`;
  }
}
