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
import { User } from '../user/user.schema';
import { AuthGuard } from '../common/auth.guard';

@Controller('api/cart')
@UseGuards(AuthGuard)
export class CartController {
  constructor(@InjectModel(User.name) private users: Model<User>) {}

  @Post('add')
  async add(@Req() req, @Body() b: { itemId: string }) {
    this.validateItemId(b?.itemId);
    await this.users.findByIdAndUpdate(req.userId, {
      $inc: { [`cartData.${b.itemId}`]: 1 },
    });
    return { success: true, message: 'Added to cart' };
  }

  @Post('remove')
  async remove(@Req() req, @Body() b: { itemId: string }) {
    this.validateItemId(b?.itemId);
    const user = await this.users.findById(req.userId);
    if (user?.cartData?.[b.itemId] > 0) {
      await this.users.findByIdAndUpdate(req.userId, {
        $inc: { [`cartData.${b.itemId}`]: -1 },
      });
    }
    return { success: true, message: 'Removed from cart' };
  }

  @Post('get')
  async get(@Req() req) {
    const user = await this.users.findById(req.userId);
    return { success: true, cartData: user?.cartData ?? {} };
  }

  private validateItemId(itemId?: string) {
    if (!itemId || !/^[A-Za-z0-9_-]+$/.test(itemId)) {
      throw new BadRequestException('A valid item ID is required');
    }
  }
}
