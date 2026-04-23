import {
  Controller,
  Get,
  Param,
  UseGuards,
} from '@nestjs/common';
import { OrderItemService } from './order-item.service';
import { AuthGuard } from '@nestjs/passport';
import { ACGuard, UseRoles } from 'nest-access-control';
import { ApiOperation, ApiTags, ApiParam } from '@nestjs/swagger';

@ApiTags('order-items')
@Controller('order-item')
export class OrderItemController {
  constructor(private readonly orderItemService: OrderItemService) {}

  @Get('order/:orderId')
  @UseGuards(AuthGuard('jwt'), ACGuard)
  @UseRoles({
    possession: 'own',
    action: 'read',
    resource: 'orders',
  })
  @ApiOperation({ summary: 'Fetch all items in an order' })
  @ApiParam({ name: 'orderId', description: 'The order ID', example: 1 })
  findOrderItemsByOrderId(@Param('orderId') orderId: number) {
    return this.orderItemService.findOrderItemsByOrderId(orderId);
  }
}
