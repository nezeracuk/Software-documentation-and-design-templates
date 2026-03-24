import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Book, BookDocument } from '../../domain';
import { IBookRepository, CreateBookDto } from '../interfaces';

@Injectable()
export class BookRepository implements IBookRepository {
  constructor(
    @InjectModel(Book.name)
    private readonly model: Model<BookDocument>,
  ) {}

  async create(data: CreateBookDto): Promise<BookDocument> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<BookDocument | null> {
    return this.model.findById(id).populate('author').exec();
  }

  async findAll(): Promise<BookDocument[]> {
    return this.model.find().populate('author').exec();
  }

  async createBulk(items: CreateBookDto[]): Promise<BookDocument[]> {
    return this.model.insertMany(items);
  }
}
