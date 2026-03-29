import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Author, AuthorDocument } from '../../domain';
import { IAuthorRepository } from '../interfaces';

@Injectable()
export class AuthorRepository implements IAuthorRepository {
  constructor(
    @InjectModel(Author.name)
    private readonly model: Model<AuthorDocument>,
  ) {}

  async create(data: { firstName: string; lastName: string }): Promise<AuthorDocument> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<AuthorDocument | null> {
    return this.model.findById(id).exec();
  }

  async findByName(firstName: string, lastName: string): Promise<AuthorDocument | null> {
    return this.model.findOne({ firstName, lastName }).exec();
  }

  async findAll(): Promise<AuthorDocument[]> {
    return this.model.find().exec();
  }
}
