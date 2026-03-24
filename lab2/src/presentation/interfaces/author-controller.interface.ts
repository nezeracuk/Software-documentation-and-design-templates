import { AuthorDocument } from '../../domain';

export interface IAuthorController {
  findAll(): Promise<AuthorDocument[]>;
  findById(id: string): Promise<AuthorDocument | null>;
  importCsv(filePath: string): Promise<{ message: string }>;
}
