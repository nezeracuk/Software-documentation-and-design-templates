import {
  Controller, Get, Post, Param, Body, NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AdmissionService } from '../business-logic';

@ApiTags('admissions')
@Controller('admissions')
export class AdmissionController {
  constructor(private readonly admissionService: AdmissionService) {}

  @Get()
  @ApiOperation({ summary: 'Get all admissions' })
  async findAll() {
    return this.admissionService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get admission by ID' })
  async findById(@Param('id') id: string) {
    const admission = await this.admissionService.findById(id);
    if (!admission) throw new NotFoundException('Admission not found');
    return admission;
  }

  @Post()
  @ApiOperation({ summary: 'Create an admission (inpatient case)' })
  async create(@Body() body: { patientId: string; reason: string }) {
    return this.admissionService.create(body.patientId, body.reason);
  }

  @Post(':id/assign-bed')
  @ApiOperation({ summary: 'Assign a bed to admission' })
  async assignBed(
    @Param('id') id: string,
    @Body() body: { bedId: string; patientId: string },
  ) {
    return this.admissionService.assignBed(id, body.bedId, body.patientId);
  }

  @Post(':id/discharge')
  @ApiOperation({ summary: 'Discharge patient' })
  async discharge(@Param('id') id: string) {
    const admission = await this.admissionService.discharge(id);
    if (!admission) throw new NotFoundException('Admission not found');
    return admission;
  }
}
