import { WardDocument } from '../../domain';

export interface CreateWardDto {
  name: string;
}

export interface IWardRepository {
  create(data: CreateWardDto): Promise<WardDocument>;
  findById(id: string): Promise<WardDocument | null>;
  findAll(): Promise<WardDocument[]>;
  update(id: string, data: Partial<CreateWardDto>): Promise<WardDocument | null>;
  delete(id: string): Promise<boolean>;
}

export const WARD_REPOSITORY = Symbol('WARD_REPOSITORY');
