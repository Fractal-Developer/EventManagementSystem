import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // ✅ Включаем CORS для фронтенда Vite (порт 5173)
  app.enableCors({
    origin: 'http://localhost:5173',  // Vite dev server
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,  // для cookies/JWT
    allowedHeaders: 'Content-Type,Authorization',
  });

  app.useGlobalPipes(new ValidationPipe({
  transform: true,
  whitelist: true,
  forbidNonWhitelisted: true,
}));
  
  await app.listen(process.env.PORT ?? 3000);
  
  console.log('🚀 Backend running on http://localhost:3000');
}
bootstrap();

