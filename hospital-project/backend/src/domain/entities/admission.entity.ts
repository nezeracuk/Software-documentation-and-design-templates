import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Patient } from './patient.entity';

export type AdmissionDocument = HydratedDocument<Admission>;

@Schema({ collection: 'admissions', timestamps: true })
export class Admission {
  @Prop({ type: Types.ObjectId, ref: Patient.name, required: true })
  patient!: Types.ObjectId;

  @Prop({ required: true, maxlength: 200 })
  reason!: string;

  @Prop({ required: true, enum: ['active', 'discharged'], default: 'active' })
  status!: string;

  @Prop({ required: true })
  admittedAt!: Date;
}

export const AdmissionSchema = SchemaFactory.createForClass(Admission);
