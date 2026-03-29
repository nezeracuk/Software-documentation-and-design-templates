import { Module } from '@nestjs/common';
import { DataAccessModule } from '../data-access';
import { PatientService } from './patient.service';
import { WardService } from './ward.service';
import { BedService } from './bed.service';
import { AdmissionService } from './admission.service';
import { MedicalRecordService } from './medical-record.service';

@Module({
  imports: [DataAccessModule],
  providers: [
    PatientService,
    WardService,
    BedService,
    AdmissionService,
    MedicalRecordService,
  ],
  exports: [
    PatientService,
    WardService,
    BedService,
    AdmissionService,
    MedicalRecordService,
  ],
})
export class BusinessLogicModule {}
