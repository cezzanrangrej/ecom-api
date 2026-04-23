import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateCartItemDto {
  @ApiProperty({
    description: 'The product ID to add to cart',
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
}
