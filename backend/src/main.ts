import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableShutdownHooks();
  app.enableCors({
    origin: process.env.ORIGIN,
    methods: 'GET,POST,DELETE',
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('Quiz Builder')
    .setDescription('API documentation for Quiz Builder')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  app.use(
    '/scalar',
    apiReference({
      content: document,
      theme: 'moon',
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
