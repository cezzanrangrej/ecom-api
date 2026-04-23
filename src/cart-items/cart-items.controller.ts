import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { CartItemsService } from './cart-items.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { RemoveCartItemDto } from './dto/remove-cart-item.dto';
import { AuthGuard } from '@nestjs/passport';
import { ACGuard, UseRoles } from 'nest-access-control';
import { ApiOperation, ApiTags, ApiParam, ApiBody } from '@nestjs/swagger';

@ApiTags('cart-items')
@Controller('cart-items')
export class CartItemsController {
  constructor(private readonly cartItemsService: CartItemsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), ACGuard)
  @UseRoles({
    possession: 'own',
    action: 'create',
    resource: 'cart',
  })
  @ApiOperation({ summary: 'Add a product to cart' })
  @ApiBody({ type: CreateCartItemDto })
  addCartItem(@Body() createCartItemDto: CreateCartItemDto) {
    return this.cartItemsService.addCartItem(createCartItemDto);
  }

  @Delete()
  @UseGuards(AuthGuard('jwt'), ACGuard)
  @UseRoles({
    possession: 'own',
    action: 'delete',
    resource: 'cart',
  })
  @ApiOperation({ summary: 'Remove a product from cart' })
  @ApiBody({ type: RemoveCartItemDto })
  removeCartItem(@Body() removeCartItemDto: RemoveCartItemDto) {
    return this.cartItemsService.removeCartItem(removeCartItemDto);
  }

  @Patch()
  @UseGuards(AuthGuard('jwt'), ACGuard)
  @UseRoles({
    possession: 'own',
    action: 'update',
    resource: 'cart',
  })
  @ApiOperation({ summary: 'Update product quantity in cart' })
  @ApiBody({ type: UpdateCartItemDto })
  updateCartItemQuantity(@Body() updateCartItemDto: UpdateCartItemDto) {
    return this.cartItemsService.updateCartItemQuantity(updateCartItemDto);
  }
}
