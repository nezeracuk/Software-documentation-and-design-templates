import { Inject, Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';
import { Types } from 'mongoose';
import {
  IAuthorRepository,
  AUTHOR_REPOSITORY,
  IBookRepository,
  BOOK_REPOSITORY,
} from '../data-access';

interface CsvRow {
  title: string;
  isbn: string;
  price: string;
  genre: string;
  published_year: string;
  author_first_name: string;
  author_last_name: string;
}

@Injectable()
export class ImportService {
  private readonly logger = new Logger(ImportService.name);

  constructor(
    @Inject(AUTHOR_REPOSITORY)
    private readonly authorRepo: IAuthorRepository,
    @Inject(BOOK_REPOSITORY)
    private readonly bookRepo: IBookRepository,
  ) {}

  async importFromCsv(filePath: string): Promise<void> {
    const absolutePath = path.resolve(filePath);
    const fileContent = fs.readFileSync(absolutePath, 'utf-8');

    const rows: CsvRow[] = parse(fileContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    });

    this.logger.log(`Read ${rows.length} rows from CSV`);

    const authorCache = new Map<string, Types.ObjectId>();

    for (const row of rows) {
      const authorKey = `${row.author_first_name}|${row.author_last_name}`;

      let authorId = authorCache.get(authorKey);
      if (!authorId) {
        let author = await this.authorRepo.findByName(
          row.author_first_name,
          row.author_last_name,
        );
        if (!author) {
          author = await this.authorRepo.create({
            firstName: row.author_first_name,
            lastName: row.author_last_name,
          });
        }
        authorId = author._id as Types.ObjectId;
        authorCache.set(authorKey, authorId);
      }

      await this.bookRepo.create({
        title: row.title,
        isbn: row.isbn,
        price: parseFloat(row.price),
        genre: row.genre,
        publishedYear: parseInt(row.published_year, 10),
        author: authorId,
      });
    }

    this.logger.log(
      `Import complete: ${rows.length} books, ${authorCache.size} authors`,
    );
  }
}
