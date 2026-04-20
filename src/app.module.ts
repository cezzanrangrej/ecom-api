import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserModule } from './user/user.module';
import { CategoryModule } from './category/category.module';
import { ProductModule } from './product/product.module';
import { CartModule } from './cart/cart.module';
import { CartItemsModule } from './cart-items/cart-items.module';
import { OrderModule } from './order/order.module';
import { OrderItemModule } from './order-item/order-item.module';
import { ReviewModule } from './review/review.module';
import { AuthModule } from './auth/auth.module';

import { AccessControlModule } from 'nest-access-control';
import { roles } from './auth/roles/user-roles';

// Entities
import { CartItem } from './cart-items/entities/cart-item.entity';
import { User } from './user/entities/user.entity';
import { Order } from './order/entities/order.entity';
import { OrderItem } from './order-item/entities/order-item.entity';
import { Review } from './review/entities/review.entity';
import { Product } from './product/entities/product.entity';
import { Cart } from './cart/entities/cart.entity';
import { Category } from './category/entities/category.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRoot({
      type: 'mysql', // ✅ FIXED (no env dependency)

      host: process.env.MYSQLHOST,        // ✅ matches Railway/Render env
      port: +process.env.MYSQLPORT || 3306,

      username: process.env.MYSQLUSER,
      password: process.env.MYSQLPASSWORD,
      database: process.env.MYSQLDATABASE,

      entities: [
        User,
        Order,
        OrderItem,
        Review,
        Product,
        Cart,
        CartItem,
        Category,
      ],

      synchronize: true,
      logging: true,
    }),

    UserModule,
    CategoryModule,
    ProductModule,
    CartModule,
    CartItemsModule,
    OrderModule,
    OrderItemModule,
    ReviewModule,
    AuthModule,

    AccessControlModule.forRoles(roles),
  ],

  controllers: [AppController],
})
export class AppModule {}