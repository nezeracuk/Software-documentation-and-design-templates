import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Bed, BedDocument } from '../../domain';
import { IBedRepository, CreateBedDto } from '../interfaces';

@Injectable()
export class BedRepository implements IBedRepository {
  constructor(
    @InjectModel(Bed.name)
    private readonly model: Model<BedDocument>,
  ) {}

  async create(data: CreateBedDto): Promise<BedDocument> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<BedDocument | null> {
    return this.model.findById(id).populate({ path: 'room', populate: { path: 'ward' } }).exec();
  }

  async findAll(): Promise<BedDocument[]> {
    return this.model.find().populate({ path: 'room', populate: { path: 'ward' } }).exec();
  }

  async findFree(): Promise<BedDocument[]> {
    return this.model
      .find({ status: 'free' })
      .populate({ path: 'room', populate: { path: 'ward' } })
      .exec();
  }

  async updateStatus(id: string, status: string): Promise<BedDocument | null> {
    return this.model.findByIdAndUpdate(id, { status }, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.model.findByIdAndDelete(id).exec();
    return result !== null;
  }
}
