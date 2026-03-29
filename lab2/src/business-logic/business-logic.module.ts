import { Module } from '@nestjs/common';
import { DataAccessModule } from '../data-access';
import { ImportService } from './import.service';

@Module({
  imports: [DataAccessModule],
  providers: [ImportService],
  exports: [ImportService],
})
export class BusinessLogicModule {}
