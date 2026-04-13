import { Module } from '@nestjs/common';
import { BusinessLogicModule } from '../business-logic';
import { PatientController } from './patient.controller';
import { WardController } from './ward.controller';
import { BedController } from './bed.controller';
import { AdmissionController } from './admission.controller';
import { MedicalRecordController } from './medical-record.controller';

@Module({
  imports: [BusinessLogicModule],
  controllers: [
    PatientController,
    WardController,
    BedController,
    AdmissionController,
    MedicalRecordController,
  ],
})
export class PresentationModule {}
