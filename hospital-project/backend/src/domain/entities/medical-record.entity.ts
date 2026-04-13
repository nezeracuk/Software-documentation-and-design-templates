import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Patient } from './patient.entity';

export type MedicalRecordDocument = HydratedDocument<MedicalRecord>;

@Schema({ collection: 'medical_records', timestamps: true })
export class MedicalRecord {
  @Prop({ type: Types.ObjectId, ref: Patient.name, required: true, unique: true })
  patient!: Types.ObjectId;

  @Prop({ default: '' })
  allergies!: string;

  @Prop({ default: '' })
  medications!: string;

  @Prop({ default: '' })
  notes!: string;
}

export const MedicalRecordSchema = SchemaFactory.createForClass(MedicalRecord);
