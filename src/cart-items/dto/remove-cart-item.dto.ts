import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class RemoveCartItemDto {
  @ApiProperty({
    description: 'The cart ID',
    example: 1,
    required: true,
  })
  @IsNotEmpty()
  @IsNumber()
  cartId: number;

  @ApiProperty({
    description: 'The product ID to remove from cart',
    example: 5,
    required: true,
  })
  @IsNotEmpty()
  @IsNumber()
  productId: number;
}
