import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalFilters(new AllExceptionsFilter());

  // Swagger / OpenAPI
  const config = new DocumentBuilder()
    .setTitle('eSIM RSP — SM-DP+ Server')
    .setDescription(
      'Implementation of GSMA SGP.22 v3.1 Remote SIM Provisioning interfaces.\n\n' +
      '**ES2+** — Operator → SM-DP+ (profile lifecycle management)\n\n' +
      '**ES9+** — LPA (device) → SM-DP+ (profile download flow)',
    )
    .setVersion('0.1.0')
    .addTag('ES2+ (Operator → SM-DP+)')
    .addTag('ES9+ (LPA → SM-DP+)')
    .addTag('Profiles')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`🚀 eSIM RSP server running on http://localhost:${port}`);
  console.log(`📖 Swagger UI: http://localhost:${port}/api`);
}

bootstrap();
