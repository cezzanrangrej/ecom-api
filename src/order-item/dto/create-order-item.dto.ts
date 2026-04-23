import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateOrderItemDto {
  @ApiProperty({
    description: 'The order ID',
    example: 1,
    required: true,
  })
  @IsNotEmpty()
  @IsNumber()
  orderId: number;

  @ApiProperty({
    description: 'The product ID',
    example: 5,
    required: true,
  })
  @IsNotEmpty()
  @IsNumber()
  productId: number;

  @ApiProperty({
    description: 'The quantity of product ordered',
    example: 2,
    required: true,
  })
  @IsNotEmpty()
  @IsNumber()
  quantity: number;
}
