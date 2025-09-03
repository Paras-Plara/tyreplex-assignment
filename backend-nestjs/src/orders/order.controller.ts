import { Controller, Post, Get, Param, Body, Req, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Req() req, @Body() dto: CreateOrderDto) {
    return this.orderService.createOrder(req.user.mobile, dto.amount);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  getUserOrders(@Req() req) {
    return this.orderService.getOrders(req.user.mobile);
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.orderService.getOrderById(parseInt(id, 10));
  }
}
