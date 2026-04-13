import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Ward } from './ward.entity';

export type RoomDocument = HydratedDocument<Room>;

@Schema({ collection: 'rooms' })
export class Room {
  @Prop({ required: true, maxlength: 20 })
  number!: string;

  @Prop({ type: Types.ObjectId, ref: Ward.name, required: true })
  ward!: Types.ObjectId;
}

export const RoomSchema = SchemaFactory.createForClass(Room);
