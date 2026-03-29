import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BedAssignment, BedAssignmentDocument } from '../../domain';
import { IBedAssignmentRepository, CreateBedAssignmentDto } from '../interfaces';

@Injectable()
export class BedAssignmentRepository implements IBedAssignmentRepository {
  constructor(
    @InjectModel(BedAssignment.name)
    private readonly model: Model<BedAssignmentDocument>,
  ) {}

  async create(data: CreateBedAssignmentDto): Promise<BedAssignmentDocument> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<BedAssignmentDocument | null> {
    return this.model.findById(id).populate('admission bed').exec();
  }

  async findAll(): Promise<BedAssignmentDocument[]> {
    return this.model.find().populate('admission bed').exec();
  }

  async release(id: string, releasedAt: Date): Promise<BedAssignmentDocument | null> {
    return this.model
      .findByIdAndUpdate(id, { releasedAt }, { new: true })
      .populate('admission bed')
      .exec();
  }
}
