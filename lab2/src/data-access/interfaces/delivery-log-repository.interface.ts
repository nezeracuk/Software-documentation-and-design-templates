import { DeliveryLogDocument } from '../../domain';
import { Types } from 'mongoose';

export interface CreateDeliveryLogDto {
  patient: Types.ObjectId;
  bedAssignment: Types.ObjectId;
  arrivedAt: Date;
}

export interface IDeliveryLogRepository {
  create(data: CreateDeliveryLogDto): Promise<DeliveryLogDocument>;
  findAll(): Promise<DeliveryLogDocument[]>;
}

export const DELIVERY_LOG_REPOSITORY = Symbol('DELIVERY_LOG_REPOSITORY');
