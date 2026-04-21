import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Seguridad
  app.use(helmet());

  // CORS
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Validación global
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));

  // Swagger/OpenAPI
  const config = new DocumentBuilder()
    .setTitle('Sistema de Registro Turístico de Bolivia')
    .setDescription('API para gestión de destinos turísticos, proveedores y reservas')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`🚀 Servidor ejecutándose en http://localhost:${port}`);
  console.log(`📚 API docs disponible en http://localhost:${port}/api`);
}

bootstrap().catch((err) => {
  console.error('Error iniciando la aplicación:', err);
  process.exit(1);
});
