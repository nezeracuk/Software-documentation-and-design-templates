import { AdmissionDocument } from '../../domain';
import { Types } from 'mongoose';

export interface CreateAdmissionDto {
  patient: Types.ObjectId;
  reason: string;
  status: string;
  admittedAt: Date;
}

export interface IAdmissionRepository {
  create(data: CreateAdmissionDto): Promise<AdmissionDocument>;
  findById(id: string): Promise<AdmissionDocument | null>;
  findAll(): Promise<AdmissionDocument[]>;
  findByPatient(patientId: string): Promise<AdmissionDocument[]>;
  updateStatus(id: string, status: string): Promise<AdmissionDocument | null>;
  delete(id: string): Promise<boolean>;
}

export const ADMISSION_REPOSITORY = Symbol('ADMISSION_REPOSITORY');
