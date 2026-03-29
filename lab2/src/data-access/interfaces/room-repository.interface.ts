import { RoomDocument } from '../../domain';
import { Types } from 'mongoose';

export interface CreateRoomDto {
  number: string;
  ward: Types.ObjectId;
}

export interface IRoomRepository {
  create(data: CreateRoomDto): Promise<RoomDocument>;
  findById(id: string): Promise<RoomDocument | null>;
  findAll(): Promise<RoomDocument[]>;
  findByWard(wardId: string): Promise<RoomDocument[]>;
  delete(id: string): Promise<boolean>;
}

export const ROOM_REPOSITORY = Symbol('ROOM_REPOSITORY');
