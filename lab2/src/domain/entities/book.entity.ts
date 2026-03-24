import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Author } from './author.entity';

export type BookDocument = HydratedDocument<Book>;

@Schema({ collection: 'books' })
export class Book {
  @Prop({ required: true, maxlength: 200 })
  title: string;

  @Prop({ required: true, unique: true, maxlength: 13 })
  isbn: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true, maxlength: 50 })
  genre: string;

  @Prop({ required: true })
  publishedYear: number;

  @Prop({ type: Types.ObjectId, ref: Author.name, required: true })
  author: Types.ObjectId;
}

export const BookSchema = SchemaFactory.createForClass(Book);
