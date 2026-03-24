import { BookDocument } from '../../domain';

export interface IBookController {
  findAll(): Promise<BookDocument[]>;
  findById(id: string): Promise<BookDocument | null>;
}
