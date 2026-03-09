import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { loginSchema } from './dto/login.dto';
import type { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { YupValidationPipe } from './yup-validation.pipe';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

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
  async login(
    @Body(new YupValidationPipe(loginSchema))
    dto: LoginDto
  ): Promise<{ token: string }> {
    const responce = await this.appService.login(dto);
    console.log('Responce from server (login): ', responce);
    return responce;
  }
  @Post('auth/register')
  async register(@Body() dto: RegisterDto): Promise<{ token: string }> {
    const responce = await this.appService.register(dto);
    console.log('Responce from server (register): ', responce);
    return responce;
  }
}
