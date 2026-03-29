import { Inject, Injectable } from '@nestjs/common';
import { MedicalRecordDocument } from '../domain';
import {
  IMedicalRecordRepository, MEDICAL_RECORD_REPOSITORY, UpdateMedicalRecordDto,
} from '../data-access';

@Injectable()
export class MedicalRecordService {
  constructor(
    @Inject(MEDICAL_RECORD_REPOSITORY)
    private readonly repo: IMedicalRecordRepository,
  ) {}

  async findByPatient(patientId: string): Promise<MedicalRecordDocument | null> {
    return this.repo.findByPatient(patientId);
  }

  async update(id: string, data: UpdateMedicalRecordDto): Promise<MedicalRecordDocument | null> {
    return this.repo.update(id, data);
  }
}
