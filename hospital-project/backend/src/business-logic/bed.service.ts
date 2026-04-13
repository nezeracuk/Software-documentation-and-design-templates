import { Inject, Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { BedDocument } from '../domain';
import {
  IBedRepository, BED_REPOSITORY,
  IRoomRepository, ROOM_REPOSITORY,
  IWardRepository, WARD_REPOSITORY,
  CreateBedDto,
} from '../data-access';

@Injectable()
export class BedService {
  constructor(
    @Inject(BED_REPOSITORY)
    private readonly bedRepo: IBedRepository,
    @Inject(ROOM_REPOSITORY)
    private readonly roomRepo: IRoomRepository,
    @Inject(WARD_REPOSITORY)
    private readonly wardRepo: IWardRepository,
  ) {}

  async findAll(): Promise<BedDocument[]> {
    return this.bedRepo.findAll();
  }

  async findFree(): Promise<BedDocument[]> {
    return this.bedRepo.findFree();
  }

  async findById(id: string): Promise<BedDocument | null> {
    return this.bedRepo.findById(id);
  }

  async create(data: CreateBedDto): Promise<BedDocument> {
    return this.bedRepo.create(data);
  }

  async updateStatus(id: string, status: string): Promise<BedDocument | null> {
    return this.bedRepo.updateStatus(id, status);
  }

  async delete(id: string): Promise<boolean> {
    return this.bedRepo.delete(id);
  }
}
