import { Module } from '@nestjs/common';
import { BusinessLogicModule } from '../business-logic';

@Module({
  imports: [BusinessLogicModule],
})
export class PresentationModule {}
