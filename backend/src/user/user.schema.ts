import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ minimize: false })
export class User {
  @Prop({ required: true }) name: string;
  @Prop({ required: true, unique: true }) email: string;
  @Prop({ required: true }) password: string;
  @Prop({ type: Object, default: {} }) cartData: Record<string, number>;
}
export const UserSchema = SchemaFactory.createForClass(User);
