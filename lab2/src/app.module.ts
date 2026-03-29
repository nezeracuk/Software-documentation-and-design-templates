import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DataAccessModule } from './data-access';
import { BusinessLogicModule } from './business-logic';
import { PresentationModule } from './presentation';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/bookstore'),
    DataAccessModule,
    BusinessLogicModule,
    PresentationModule,
  ],
})
export class AppModule {}
