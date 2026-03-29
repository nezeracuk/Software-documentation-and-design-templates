import { MedicalRecordDocument } from '../../domain';
import { Types } from 'mongoose';

export interface CreateMedicalRecordDto {
  patient: Types.ObjectId;
  allergies?: string;
  medications?: string;
  notes?: string;
}

export interface UpdateMedicalRecordDto {
  allergies?: string;
  medications?: string;
  notes?: string;
}

export interface IMedicalRecordRepository {
  create(data: CreateMedicalRecordDto): Promise<MedicalRecordDocument>;
  findByPatient(patientId: string): Promise<MedicalRecordDocument | null>;
  update(id: string, data: UpdateMedicalRecordDto): Promise<MedicalRecordDocument | null>;
}

export const MEDICAL_RECORD_REPOSITORY = Symbol('MEDICAL_RECORD_REPOSITORY');
