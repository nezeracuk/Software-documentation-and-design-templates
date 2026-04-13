import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Admission } from './admission.entity';
import { Bed } from './bed.entity';

export type BedAssignmentDocument = HydratedDocument<BedAssignment>;

@Schema({ collection: 'bed_assignments', timestamps: true })
export class BedAssignment {
  @Prop({ type: Types.ObjectId, ref: Admission.name, required: true })
  admission!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: Bed.name, required: true })
  bed!: Types.ObjectId;

  @Prop({ required: true })
  assignedAt!: Date;

  @Prop({ type: Date, default: null })
  releasedAt!: Date | null;
}

export const BedAssignmentSchema = SchemaFactory.createForClass(BedAssignment);
