import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Patient, PatientDocument } from '../../domain';
import { IPatientRepository, CreatePatientDto, UpdatePatientDto } from '../interfaces';

@Injectable()
export class PatientRepository implements IPatientRepository {
  constructor(
    @InjectModel(Patient.name)
    private readonly model: Model<PatientDocument>,
  ) {}

  async create(data: CreatePatientDto): Promise<PatientDocument> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<PatientDocument | null> {
    return this.model.findById(id).exec();
  }

  async findAll(): Promise<PatientDocument[]> {
    return this.model.find().exec();
  }

  async search(firstName: string, lastName: string): Promise<PatientDocument | null> {
    return this.model.findOne({ firstName, lastName }).exec();
  }

  async update(id: string, data: UpdatePatientDto): Promise<PatientDocument | null> {
    return this.model.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.model.findByIdAndDelete(id).exec();
    return result !== null;
  }
}
