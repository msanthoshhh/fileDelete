import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ collection: 'users', timestamps: true })
export class User extends Document {
  @Prop() name: string;
  @Prop() firstName?: string;
  @Prop() lastName?: string;
  @Prop() phoneNo: string;
  @Prop({ type: String }) workPhoneNo?: string;
  @Prop({ type: Types.ObjectId, ref: 'Business' }) businessId?: Types.ObjectId;
  @Prop() email?: string;
}
export const UserSchema = SchemaFactory.createForClass(User);
