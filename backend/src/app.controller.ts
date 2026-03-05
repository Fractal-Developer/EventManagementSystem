import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from './app.service';
import {LoginDto} from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('events')
  getEvents(): string {
    console.log
    return this.appService.getEvents();
  }

  @Get('events/:id')
  getEventsId(@Param('id') id: string): string {
    return this.appService.getEventsId(id);
  }

/* NestJS dto — это Data Transfer Object.
DTO — это объект, который описывает структуру данных, которые:
приходят в запросе (request body)
или отправляются в ответе (response */

  @Post('auth/login')
  login(@Body() dto: LoginDto): string {
    return this.appService.login(dto);
  }
  @Post('auth/register')
  register(@Body() dto: RegisterDto): string {
    return this.appService.register(dto);
  }
}
