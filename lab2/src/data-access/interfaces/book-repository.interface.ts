import { BookDocument } from '../../domain';
import { Types } from 'mongoose';

export interface CreateBookDto {
  title: string;
  isbn: string;
  price: number;
  genre: string;
  publishedYear: number;
  author: Types.ObjectId;
}

export interface IBookRepository {
  create(data: CreateBookDto): Promise<BookDocument>;
  findById(id: string): Promise<BookDocument | null>;
  findAll(): Promise<BookDocument[]>;
  createBulk(items: CreateBookDto[]): Promise<BookDocument[]>;
}

export const BOOK_REPOSITORY = Symbol('BOOK_REPOSITORY');
