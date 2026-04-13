export { DataAccessModule } from './data-access.module';
export {
  IPatientRepository, PATIENT_REPOSITORY, CreatePatientDto, UpdatePatientDto,
  IWardRepository, WARD_REPOSITORY, CreateWardDto,
  IRoomRepository, ROOM_REPOSITORY, CreateRoomDto,
  IBedRepository, BED_REPOSITORY, CreateBedDto,
  IAdmissionRepository, ADMISSION_REPOSITORY, CreateAdmissionDto,
  IBedAssignmentRepository, BED_ASSIGNMENT_REPOSITORY, CreateBedAssignmentDto,
  IMedicalRecordRepository, MEDICAL_RECORD_REPOSITORY, CreateMedicalRecordDto, UpdateMedicalRecordDto,
  IDeliveryLogRepository, DELIVERY_LOG_REPOSITORY, CreateDeliveryLogDto,
} from './interfaces';
