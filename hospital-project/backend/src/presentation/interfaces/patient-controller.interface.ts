import { PatientDocument } from '../../domain';

export interface IPatientController {
  findAll(): Promise<PatientDocument[]>;
  findById(id: string): Promise<PatientDocument | null>;
  create(body: { firstName: string; lastName: string; dob: string; phone: string }): Promise<PatientDocument>;
  update(id: string, body: { firstName?: string; lastName?: string; dob?: string; phone?: string }): Promise<PatientDocument | null>;
  remove(id: string): Promise<{ deleted: boolean }>;
}
