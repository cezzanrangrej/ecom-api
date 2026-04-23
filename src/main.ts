import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  try {
    console.log('🚀 Starting NestJS application...');

    const app = await NestFactory.create(AppModule);
    console.log('✅ App created');

    // Global validation pipe
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    app.use(cookieParser());
    console.log('✅ Middleware applied');

    // Enable CORS
    app.enableCors({
      origin: process.env.FRONTEND_URL || 'http://localhost:3000',
      credentials: true,
    });

    // Swagger configuration
    const options = new DocumentBuilder()
      .setTitle('E-Commerce API')
      .setDescription(
        'Complete REST API documentation for the E-Commerce application with authentication, product management, cart, orders, and reviews.',
      )
      .setVersion('1.0.0')
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token',
        },
        'JWT',
      )
      .addTag('auth', 'Authentication endpoints')
      .addTag('users', 'User management')
      .addTag('products', 'Product catalog')
      .addTag('categories', 'Category management')
      .addTag('cart', 'Shopping cart')
      .addTag('cart-items', 'Cart items')
      .addTag('orders', 'Order management')
      .addTag('order-items', 'Order items')
      .addTag('reviews', 'Product reviews')
      .build();

    const document = SwaggerModule.createDocument(app, options);
    SwaggerModule.setup('api-docs', app, document, {
      swaggerOptions: {
        persistAuthorization: true,
      },
      customCss: '.swagger-ui .topbar { display: none }',
      customSiteTitle: 'E-Commerce API Docs',
    });

    console.log('✅ Swagger setup complete at /api-docs');

    const PORT = process.env.PORT || 3000;

    await app.listen(PORT);

    console.log(`🔥 Server is running on port: ${PORT}`);
    console.log(`📄 API Docs available at: http://localhost:${PORT}/api-docs`);
  } catch (error) {
    console.error('❌ Application failed to start:', error);
    process.exit(1);
  }
}

bootstrap();