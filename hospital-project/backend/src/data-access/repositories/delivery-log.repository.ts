import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DeliveryLog, DeliveryLogDocument } from '../../domain';
import { IDeliveryLogRepository, CreateDeliveryLogDto } from '../interfaces';

@Injectable()
export class DeliveryLogRepository implements IDeliveryLogRepository {
  constructor(
    @InjectModel(DeliveryLog.name)
    private readonly model: Model<DeliveryLogDocument>,
  ) {}

  async create(data: CreateDeliveryLogDto): Promise<DeliveryLogDocument> {
    return this.model.create(data);
  }

  async findAll(): Promise<DeliveryLogDocument[]> {
    return this.model.find().populate('patient bedAssignment').exec();
  }
}
