import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { PrismaService } from './prisma.service'; // Import PrismaService
declare const module: any;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Get PrismaService instance
  const prismaService = app.get(PrismaService);

  // Create default roles if they don't exist
  const rolesToCreate = ['ADMIN', 'MANAGER', 'TECHNICIAN'];
  for (const roleName of rolesToCreate) {
    await prismaService.role.upsert({
      where: { name: roleName },
      update: {},
      create: { name: roleName, description: `Role for ${roleName}` },
    });
  }
  console.log('Default roles ensured.');

  // Security middleware
  app.use(helmet());
  
  // Enhanced CORS configuration
  app.enableCors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: 'GET,POST,PUT,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Authorization, X-Requested-With',
    credentials: true,
    maxAge: 86400, // 24 hours
  });

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
  }));

  // Global prefix
  app.setGlobalPrefix('api');

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('E4 Backend API')
    .setDescription('API documentation for E4 Backend application')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 5000);

  if (module.hot) {
    module.hot.accept();
    module.hot.dispose(() => app.close());
  }
}
bootstrap();
