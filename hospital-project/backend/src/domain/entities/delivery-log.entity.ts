import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Patient } from './patient.entity';
import { BedAssignment } from './bed-assignment.entity';

export type DeliveryLogDocument = HydratedDocument<DeliveryLog>;

@Schema({ collection: 'delivery_logs' })
export class DeliveryLog {
  @Prop({ type: Types.ObjectId, ref: Patient.name, required: true })
  patient!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: BedAssignment.name, required: true })
  bedAssignment!: Types.ObjectId;

  @Prop({ required: true })
  arrivedAt!: Date;
}

export const DeliveryLogSchema = SchemaFactory.createForClass(DeliveryLog);
