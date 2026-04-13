import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  Patient, PatientSchema,
  Ward, WardSchema,
  Room, RoomSchema,
  Bed, BedSchema,
  Admission, AdmissionSchema,
  BedAssignment, BedAssignmentSchema,
  MedicalRecord, MedicalRecordSchema,
  DeliveryLog, DeliveryLogSchema,
} from '../domain';
import {
  PATIENT_REPOSITORY,
  WARD_REPOSITORY,
  ROOM_REPOSITORY,
  BED_REPOSITORY,
  ADMISSION_REPOSITORY,
  BED_ASSIGNMENT_REPOSITORY,
  MEDICAL_RECORD_REPOSITORY,
  DELIVERY_LOG_REPOSITORY,
} from './interfaces';
import {
  PatientRepository,
  WardRepository,
  RoomRepository,
  BedRepository,
  AdmissionRepository,
  BedAssignmentRepository,
  MedicalRecordRepository,
  DeliveryLogRepository,
} from './repositories';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Patient.name, schema: PatientSchema },
      { name: Ward.name, schema: WardSchema },
      { name: Room.name, schema: RoomSchema },
      { name: Bed.name, schema: BedSchema },
      { name: Admission.name, schema: AdmissionSchema },
      { name: BedAssignment.name, schema: BedAssignmentSchema },
      { name: MedicalRecord.name, schema: MedicalRecordSchema },
      { name: DeliveryLog.name, schema: DeliveryLogSchema },
    ]),
  ],
  providers: [
    { provide: PATIENT_REPOSITORY, useClass: PatientRepository },
    { provide: WARD_REPOSITORY, useClass: WardRepository },
    { provide: ROOM_REPOSITORY, useClass: RoomRepository },
    { provide: BED_REPOSITORY, useClass: BedRepository },
    { provide: ADMISSION_REPOSITORY, useClass: AdmissionRepository },
    { provide: BED_ASSIGNMENT_REPOSITORY, useClass: BedAssignmentRepository },
    { provide: MEDICAL_RECORD_REPOSITORY, useClass: MedicalRecordRepository },
    { provide: DELIVERY_LOG_REPOSITORY, useClass: DeliveryLogRepository },
  ],
  exports: [
    PATIENT_REPOSITORY,
    WARD_REPOSITORY,
    ROOM_REPOSITORY,
    BED_REPOSITORY,
    ADMISSION_REPOSITORY,
    BED_ASSIGNMENT_REPOSITORY,
    MEDICAL_RECORD_REPOSITORY,
    DELIVERY_LOG_REPOSITORY,
  ],
})
export class DataAccessModule {}
