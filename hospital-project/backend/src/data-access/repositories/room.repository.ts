import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Room, RoomDocument } from '../../domain';
import { IRoomRepository, CreateRoomDto } from '../interfaces';

@Injectable()
export class RoomRepository implements IRoomRepository {
  constructor(
    @InjectModel(Room.name)
    private readonly model: Model<RoomDocument>,
  ) {}

  async create(data: CreateRoomDto): Promise<RoomDocument> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<RoomDocument | null> {
    return this.model.findById(id).populate('ward').exec();
  }

  async findAll(): Promise<RoomDocument[]> {
    return this.model.find().populate('ward').exec();
  }

  async findByWard(wardId: string): Promise<RoomDocument[]> {
    return this.model.find({ ward: wardId }).exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.model.findByIdAndDelete(id).exec();
    return result !== null;
  }
}
