import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PatientDocument = HydratedDocument<Patient>;

@Schema({ collection: 'patients', timestamps: true })
export class Patient {
  @Prop({ required: true, maxlength: 100 })
  firstName!: string;

  @Prop({ required: true, maxlength: 100 })
  lastName!: string;

  @Prop({ required: true })
  dob!: Date;

  @Prop({ required: true, maxlength: 20 })
  phone!: string;
}

export const PatientSchema = SchemaFactory.createForClass(Patient);
