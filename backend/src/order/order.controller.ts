import {
  BadRequestException,
  Body,
  Controller,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from './order.schema';
import { User } from '../user/user.schema';
import { AuthGuard } from '../common/auth.guard';

@Controller('api/order')
@UseGuards(AuthGuard)
export class OrderController {
  constructor(
    @InjectModel(Order.name) private orders: Model<Order>,
    @InjectModel(User.name) private users: Model<User>,
  ) {}

  // body: { items: [...], amount: number, address: {...} }
  @Post('place')
  async place(@Req() req, @Body() b: { items: any[]; amount: number; address: any }) {
    if (
      !Array.isArray(b?.items) ||
      b.items.length === 0 ||
      b.items.some((item) => !item || typeof item !== 'object')
    ) {
      throw new BadRequestException('At least one valid item is required');
    }
    if (!Number.isFinite(b.amount) || b.amount <= 0) {
      throw new BadRequestException('A valid order amount is required');
    }
    if (!b.address || typeof b.address !== 'object' || Array.isArray(b.address)) {
      throw new BadRequestException('A valid delivery address is required');
    }

    const order = await this.orders.create({
      userId: req.userId,
      items: b.items,
      amount: b.amount,
      address: b.address,
    });
    await this.users.findByIdAndUpdate(req.userId, { cartData: {} });
    return { success: true, orderId: order._id };
  }

  @Post('userorders')
  async userOrders(@Req() req) {
    const data = await this.orders.find({ userId: req.userId }).sort({ date: -1 });
    return { success: true, data };
  }
}
