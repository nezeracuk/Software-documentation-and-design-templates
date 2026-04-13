import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Room } from './room.entity';

export type BedDocument = HydratedDocument<Bed>;

@Schema({ collection: 'beds' })
export class Bed {
  @Prop({ required: true, unique: true, maxlength: 20 })
  code!: string;

  @Prop({ required: true, enum: ['free', 'occupied'], default: 'free' })
  status!: string;

  @Prop({ type: Types.ObjectId, ref: Room.name, required: true })
  room!: Types.ObjectId;
}

export const BedSchema = SchemaFactory.createForClass(Bed);
