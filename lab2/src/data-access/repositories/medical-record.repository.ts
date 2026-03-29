import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MedicalRecord, MedicalRecordDocument } from '../../domain';
import { IMedicalRecordRepository, CreateMedicalRecordDto, UpdateMedicalRecordDto } from '../interfaces';

@Injectable()
export class MedicalRecordRepository implements IMedicalRecordRepository {
  constructor(
    @InjectModel(MedicalRecord.name)
    private readonly model: Model<MedicalRecordDocument>,
  ) {}

  async create(data: CreateMedicalRecordDto): Promise<MedicalRecordDocument> {
    return this.model.create(data);
  }

  async findByPatient(patientId: string): Promise<MedicalRecordDocument | null> {
    return this.model.findOne({ patient: patientId }).exec();
  }

  async update(id: string, data: UpdateMedicalRecordDto): Promise<MedicalRecordDocument | null> {
    return this.model.findByIdAndUpdate(id, data, { new: true }).exec();
  }
}
