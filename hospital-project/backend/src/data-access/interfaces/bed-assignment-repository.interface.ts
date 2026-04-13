import { BedAssignmentDocument } from '../../domain';
import { Types } from 'mongoose';

export interface CreateBedAssignmentDto {
  admission: Types.ObjectId;
  bed: Types.ObjectId;
  assignedAt: Date;
}

export interface IBedAssignmentRepository {
  create(data: CreateBedAssignmentDto): Promise<BedAssignmentDocument>;
  findById(id: string): Promise<BedAssignmentDocument | null>;
  findAll(): Promise<BedAssignmentDocument[]>;
  release(id: string, releasedAt: Date): Promise<BedAssignmentDocument | null>;
}

export const BED_ASSIGNMENT_REPOSITORY = Symbol('BED_ASSIGNMENT_REPOSITORY');
