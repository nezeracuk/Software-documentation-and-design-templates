import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type WardDocument = HydratedDocument<Ward>;

@Schema({ collection: 'wards' })
export class Ward {
  @Prop({ required: true, unique: true, maxlength: 100 })
  name!: string;
}

export const WardSchema = SchemaFactory.createForClass(Ward);
