import { BedDocument } from '../../domain';
import { Types } from 'mongoose';

export interface CreateBedDto {
  code: string;
  status: string;
  room: Types.ObjectId;
}

export interface IBedRepository {
  create(data: CreateBedDto): Promise<BedDocument>;
  findById(id: string): Promise<BedDocument | null>;
  findAll(): Promise<BedDocument[]>;
  findFree(): Promise<BedDocument[]>;
  updateStatus(id: string, status: string): Promise<BedDocument | null>;
  delete(id: string): Promise<boolean>;
}

export const BED_REPOSITORY = Symbol('BED_REPOSITORY');
