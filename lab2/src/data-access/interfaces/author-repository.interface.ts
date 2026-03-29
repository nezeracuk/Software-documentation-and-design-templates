import { AuthorDocument } from '../../domain';

export interface IAuthorRepository {
  create(data: { firstName: string; lastName: string }): Promise<AuthorDocument>;
  findById(id: string): Promise<AuthorDocument | null>;
  findByName(firstName: string, lastName: string): Promise<AuthorDocument | null>;
  findAll(): Promise<AuthorDocument[]>;
}

export const AUTHOR_REPOSITORY = Symbol('AUTHOR_REPOSITORY');
