import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateCartItemDto {
  @ApiProperty({
    description: 'The product ID to update in cart',
    example: 3,
    required: true,
  })
  @IsNotEmpty()
  @IsNumber()
  productId: number;

  @ApiProperty({
    description: 'The cart ID',
    example: 1,
    required: true,
  })
  @IsNotEmpty()
  @IsNumber()
  cartId: number;

  @ApiProperty({
    description: 'The updated quantity of product',
    example: 5,
    required: true,
  })
  @IsNotEmpty()
  @IsNumber()
  quantity: number;
}
