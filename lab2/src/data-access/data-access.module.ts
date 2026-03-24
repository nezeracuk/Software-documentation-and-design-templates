import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Author, AuthorSchema, Book, BookSchema } from '../domain';
import { AUTHOR_REPOSITORY, BOOK_REPOSITORY } from './interfaces';
import { AuthorRepository, BookRepository } from './repositories';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Author.name, schema: AuthorSchema },
      { name: Book.name, schema: BookSchema },
    ]),
  ],
  providers: [
    {
      provide: AUTHOR_REPOSITORY,
      useClass: AuthorRepository,
    },
    {
      provide: BOOK_REPOSITORY,
      useClass: BookRepository,
    },
  ],
  exports: [AUTHOR_REPOSITORY, BOOK_REPOSITORY],
})
export class DataAccessModule {}
