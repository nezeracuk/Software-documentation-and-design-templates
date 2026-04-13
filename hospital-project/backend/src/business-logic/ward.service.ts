import { Inject, Injectable } from '@nestjs/common';
import { WardDocument } from '../domain';
import { IWardRepository, WARD_REPOSITORY, CreateWardDto } from '../data-access';

@Injectable()
export class WardService {
  constructor(
    @Inject(WARD_REPOSITORY)
    private readonly wardRepo: IWardRepository,
  ) {}

  async findAll(): Promise<WardDocument[]> {
    return this.wardRepo.findAll();
  }

  async findById(id: string): Promise<WardDocument | null> {
    return this.wardRepo.findById(id);
  }

  async create(data: CreateWardDto): Promise<WardDocument> {
    return this.wardRepo.create(data);
  }

  async update(id: string, data: Partial<CreateWardDto>): Promise<WardDocument | null> {
    return this.wardRepo.update(id, data);
  }

  async delete(id: string): Promise<boolean> {
    return this.wardRepo.delete(id);
  }
}
