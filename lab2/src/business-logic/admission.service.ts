import { Inject, Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { AdmissionDocument } from '../domain';
import {
  IAdmissionRepository, ADMISSION_REPOSITORY,
  IBedRepository, BED_REPOSITORY,
  IBedAssignmentRepository, BED_ASSIGNMENT_REPOSITORY,
  IDeliveryLogRepository, DELIVERY_LOG_REPOSITORY,
} from '../data-access';

@Injectable()
export class AdmissionService {
  constructor(
    @Inject(ADMISSION_REPOSITORY)
    private readonly admissionRepo: IAdmissionRepository,
    @Inject(BED_REPOSITORY)
    private readonly bedRepo: IBedRepository,
    @Inject(BED_ASSIGNMENT_REPOSITORY)
    private readonly bedAssignmentRepo: IBedAssignmentRepository,
    @Inject(DELIVERY_LOG_REPOSITORY)
    private readonly deliveryLogRepo: IDeliveryLogRepository,
  ) {}

  async findAll(): Promise<AdmissionDocument[]> {
    return this.admissionRepo.findAll();
  }

  async findById(id: string): Promise<AdmissionDocument | null> {
    return this.admissionRepo.findById(id);
  }

  async findByPatient(patientId: string): Promise<AdmissionDocument[]> {
    return this.admissionRepo.findByPatient(patientId);
  }

  async create(patientId: string, reason: string): Promise<AdmissionDocument> {
    return this.admissionRepo.create({
      patient: new Types.ObjectId(patientId),
      reason,
      status: 'active',
      admittedAt: new Date(),
    });
  }

  async assignBed(
    admissionId: string,
    bedId: string,
    patientId: string,
  ): Promise<{ bedAssignmentId: string }> {
    const now = new Date();

    await this.bedRepo.updateStatus(bedId, 'occupied');

    const assignment = await this.bedAssignmentRepo.create({
      admission: new Types.ObjectId(admissionId),
      bed: new Types.ObjectId(bedId),
      assignedAt: now,
    });

    await this.deliveryLogRepo.create({
      patient: new Types.ObjectId(patientId),
      bedAssignment: assignment._id as Types.ObjectId,
      arrivedAt: now,
    });

    return { bedAssignmentId: (assignment._id as Types.ObjectId).toString() };
  }

  async discharge(admissionId: string): Promise<AdmissionDocument | null> {
    return this.admissionRepo.updateStatus(admissionId, 'discharged');
  }

  async delete(id: string): Promise<boolean> {
    return this.admissionRepo.delete(id);
  }
}
