import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'business', timestamps: true })
export class Business extends Document {
  @Prop() businessName?: string;
  @Prop() legalOwnerName?: string;
}
export const BusinessSchema = SchemaFactory.createForClass(Business);
