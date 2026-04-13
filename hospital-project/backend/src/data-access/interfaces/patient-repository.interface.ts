import { PatientDocument } from '../../domain';

export interface CreatePatientDto {
  firstName: string;
  lastName: string;
  dob: Date;
  phone: string;
}

export interface UpdatePatientDto {
  firstName?: string;
  lastName?: string;
  dob?: Date;
  phone?: string;
}

export interface IPatientRepository {
  create(data: CreatePatientDto): Promise<PatientDocument>;
  findById(id: string): Promise<PatientDocument | null>;
  findAll(): Promise<PatientDocument[]>;
  search(firstName: string, lastName: string): Promise<PatientDocument | null>;
  update(id: string, data: UpdatePatientDto): Promise<PatientDocument | null>;
  delete(id: string): Promise<boolean>;
}

export const PATIENT_REPOSITORY = Symbol('PATIENT_REPOSITORY');
