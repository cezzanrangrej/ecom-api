import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({
    description: 'Optional shipping address for the order',
    example: '123 Main St, City, Country',
    required: false,
  })
  shippingAddress?: string;
}
