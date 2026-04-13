import {
  Controller, Get, Put, Param, Body, NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { MedicalRecordService } from '../business-logic';

@ApiTags('medical-records')
@Controller('medical-records')
export class MedicalRecordController {
  constructor(private readonly medicalRecordService: MedicalRecordService) {}

  @Get('patient/:patientId')
  @ApiOperation({ summary: 'Get medical record by patient ID' })
  async findByPatient(@Param('patientId') patientId: string) {
    const record = await this.medicalRecordService.findByPatient(patientId);
    if (!record) throw new NotFoundException('Medical record not found');
    return record;
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update medical record' })
  async update(
    @Param('id') id: string,
    @Body() body: { allergies?: string; medications?: string; notes?: string },
  ) {
    const record = await this.medicalRecordService.update(id, body);
    if (!record) throw new NotFoundException('Medical record not found');
    return record;
  }
}
