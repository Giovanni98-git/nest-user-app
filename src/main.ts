import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import 'dotenv/config';

async function bootstrap() {
  const PORT = process.env.PORT ?? 3000;
  const app = await NestFactory.create(AppModule);

  // Configuration CORS plus sécurisée
  app.enableCors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'Accept',
      'X-Requested-With',
      'Access-Control-Allow-Origin',
    ],
    exposedHeaders: ['Content-Length', 'Authorization'],
    credentials: false,
    maxAge: 86400, // 24 heures en secondes
  });

  // Configuration de Swagger
  const config = new DocumentBuilder()
    .setTitle('User Management API')
    .setDescription('API for managing users in the system')
    .setVersion('1.0')
    .addTag('users')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
    console.log(
      `Swagger documentation available at http://localhost:${PORT}/api`,
    );
    console.log(`CORS enabled`);

    if (process.env.ALLOWED_ORIGINS) {
      console.log(`Allowed origins: ${process.env.ALLOWED_ORIGINS}`);
    } else {
      console.log(`Allowed origins: ALL (development mode)`);
    }
  });
}
void bootstrap();
