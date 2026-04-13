import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Admission, AdmissionDocument } from '../../domain';
import { IAdmissionRepository, CreateAdmissionDto } from '../interfaces';

@Injectable()
export class AdmissionRepository implements IAdmissionRepository {
  constructor(
    @InjectModel(Admission.name)
    private readonly model: Model<AdmissionDocument>,
  ) {}

  async create(data: CreateAdmissionDto): Promise<AdmissionDocument> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<AdmissionDocument | null> {
    return this.model.findById(id).populate('patient').exec();
  }

  async findAll(): Promise<AdmissionDocument[]> {
    return this.model.find().populate('patient').exec();
  }

  async findByPatient(patientId: string): Promise<AdmissionDocument[]> {
    return this.model.find({ patient: patientId }).populate('patient').exec();
  }

  async updateStatus(id: string, status: string): Promise<AdmissionDocument | null> {
    return this.model
      .findByIdAndUpdate(id, { status }, { new: true })
      .populate('patient')
      .exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.model.findByIdAndDelete(id).exec();
    return result !== null;
  }
}
