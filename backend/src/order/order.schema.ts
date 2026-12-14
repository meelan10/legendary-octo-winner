import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Order {
  @Prop({ required: true }) userId: string;
  @Prop({ type: Array, required: true }) items: any[];
  @Prop({ required: true }) amount: number;
  @Prop({ type: Object, required: true }) address: Record<string, any>;
  @Prop({ default: 'Food Processing' }) status: string;
  @Prop({ default: Date.now }) date: Date;
  @Prop({ default: false }) payment: boolean;
}
export const OrderSchema = SchemaFactory.createForClass(Order);
