import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Food } from './food.schema';

@Controller('api/food')
export class FoodController {
  constructor(@InjectModel(Food.name) private foods: Model<Food>) {}

  @Get('list')
  async list() {
    return { success: true, data: await this.foods.find() };
  }

  // multipart/form-data with fields: name, description, price, category + file field "image"
  @Post('add')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: 'uploads',
        filename: (_req, file, cb) =>
          cb(null, `${Date.now()}${extname(file.originalname)}`),
      }),
    }),
  )
  async add(@Body() b: any, @UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Image is required');
    }
    if (
      !b?.name ||
      !b?.description ||
      !b?.category ||
      !Number.isFinite(Number(b.price)) ||
      Number(b.price) <= 0
    ) {
      throw new BadRequestException('Valid food details are required');
    }
    await this.foods.create({
      name: b.name,
      description: b.description,
      price: Number(b.price),
      category: b.category,
      image: file.filename,
    });
    return { success: true, message: 'Food added' };
  }
}
