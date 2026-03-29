import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ward, WardDocument } from '../../domain';
import { IWardRepository, CreateWardDto } from '../interfaces';

@Injectable()
export class WardRepository implements IWardRepository {
  constructor(
    @InjectModel(Ward.name)
    private readonly model: Model<WardDocument>,
  ) {}

  async create(data: CreateWardDto): Promise<WardDocument> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<WardDocument | null> {
    return this.model.findById(id).exec();
  }

  async findAll(): Promise<WardDocument[]> {
    return this.model.find().exec();
  }

  async update(id: string, data: Partial<CreateWardDto>): Promise<WardDocument | null> {
    return this.model.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.model.findByIdAndDelete(id).exec();
    return result !== null;
  }
}
