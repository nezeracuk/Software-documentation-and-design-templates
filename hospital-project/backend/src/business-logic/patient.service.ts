import { Inject, Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { PatientDocument } from '../domain';
import {
  IPatientRepository, PATIENT_REPOSITORY, CreatePatientDto, UpdatePatientDto,
  IMedicalRecordRepository, MEDICAL_RECORD_REPOSITORY,
} from '../data-access';

@Injectable()
export class PatientService {
  constructor(
    @Inject(PATIENT_REPOSITORY)
    private readonly patientRepo: IPatientRepository,
    @Inject(MEDICAL_RECORD_REPOSITORY)
    private readonly medicalRecordRepo: IMedicalRecordRepository,
  ) {}

  async findAll(): Promise<PatientDocument[]> {
    return this.patientRepo.findAll();
  }

  async findById(id: string): Promise<PatientDocument | null> {
    return this.patientRepo.findById(id);
  }

  async search(firstName: string, lastName: string): Promise<PatientDocument | null> {
    return this.patientRepo.search(firstName, lastName);
  }

  async create(data: CreatePatientDto): Promise<PatientDocument> {
    const patient = await this.patientRepo.create(data);
    await this.medicalRecordRepo.create({
      patient: patient._id as Types.ObjectId,
    });
    return patient;
  }

  async update(id: string, data: UpdatePatientDto): Promise<PatientDocument | null> {
    return this.patientRepo.update(id, data);
  }

  async delete(id: string): Promise<boolean> {
    return this.patientRepo.delete(id);
  }
}
