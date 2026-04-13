import {
  Controller, Get, Post, Put, Delete,
  Param, Body, NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PatientService } from '../business-logic';
import { PatientDocument } from '../domain';
import { IPatientController } from './interfaces';

@ApiTags('patients')
@Controller('patients')
export class PatientController implements IPatientController {
  constructor(private readonly patientService: PatientService) {}

  @Get()
  @ApiOperation({ summary: 'Get all patients' })
  async findAll(): Promise<PatientDocument[]> {
    return this.patientService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get patient by ID' })
  async findById(@Param('id') id: string): Promise<PatientDocument> {
    const patient = await this.patientService.findById(id);
    if (!patient) throw new NotFoundException('Patient not found');
    return patient;
  }

  @Post()
  @ApiOperation({ summary: 'Register a new patient' })
  async create(
    @Body() body: { firstName: string; lastName: string; dob: string; phone: string },
  ): Promise<PatientDocument> {
    return this.patientService.create({
      firstName: body.firstName,
      lastName: body.lastName,
      dob: new Date(body.dob),
      phone: body.phone,
    });
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update patient info' })
  async update(
    @Param('id') id: string,
    @Body() body: { firstName?: string; lastName?: string; dob?: string; phone?: string },
  ): Promise<PatientDocument> {
    const data: Record<string, unknown> = {};
    if (body.firstName !== undefined) data.firstName = body.firstName;
    if (body.lastName !== undefined) data.lastName = body.lastName;
    if (body.dob !== undefined) data.dob = new Date(body.dob);
    if (body.phone !== undefined) data.phone = body.phone;

    const patient = await this.patientService.update(id, data);
    if (!patient) throw new NotFoundException('Patient not found');
    return patient;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a patient' })
  async remove(@Param('id') id: string): Promise<{ deleted: boolean }> {
    const deleted = await this.patientService.delete(id);
    if (!deleted) throw new NotFoundException('Patient not found');
    return { deleted };
  }
}
