import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Food {
  @Prop({ required: true }) name: string;
  @Prop({ required: true }) description: string;
  @Prop({ required: true }) price: number;
  @Prop({ required: true }) category: string;
  @Prop({ required: true }) image: string;
}
export const FoodSchema = SchemaFactory.createForClass(Food);
