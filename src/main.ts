import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser'; // ✅ FIXED
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  try {
    console.log("🚀 Starting NestJS application...");

    const app = await NestFactory.create(AppModule);
    console.log("✅ App created");

    app.useGlobalPipes(new ValidationPipe());
    app.use(cookieParser());
    console.log("✅ Middleware applied");

    const options = new DocumentBuilder()
      .setTitle('E-Commerce Application APIs')
      .setDescription('E-commerce backend APIs')
      .setVersion('1.0')
      .addBearerAuth()
      .addTag('E-Commerce')
      .build();

    const document = SwaggerModule.createDocument(app, options);
    SwaggerModule.setup('/', app, document);

    console.log("✅ Swagger setup complete");

    const PORT = process.env.PORT || 3000;

    await app.listen(PORT);

    console.log(`🔥 Server is running on port: ${PORT}`);
  } catch (error) {
    console.error("❌ Application failed to start:", error);
    process.exit(1);
  }
}

bootstrap();