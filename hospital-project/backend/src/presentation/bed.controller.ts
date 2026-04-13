import {
  Controller, Get, Post, Delete,
  Param, Body, NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Types } from 'mongoose';
import { BedService } from '../business-logic';

@ApiTags('beds')
@Controller('beds')
export class BedController {
  constructor(private readonly bedService: BedService) {}

  @Get()
  @ApiOperation({ summary: 'Get all beds' })
  async findAll() {
    return this.bedService.findAll();
  }

  @Get('free')
  @ApiOperation({ summary: 'Get all free beds' })
  async findFree() {
    return this.bedService.findFree();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get bed by ID' })
  async findById(@Param('id') id: string) {
    const bed = await this.bedService.findById(id);
    if (!bed) throw new NotFoundException('Bed not found');
    return bed;
  }

  @Post()
  @ApiOperation({ summary: 'Create a bed' })
  async create(@Body() body: { code: string; roomId: string }) {
    return this.bedService.create({
      code: body.code,
      status: 'free',
      room: new Types.ObjectId(body.roomId),
    });
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a bed' })
  async remove(@Param('id') id: string) {
    const deleted = await this.bedService.delete(id);
    if (!deleted) throw new NotFoundException('Bed not found');
    return { deleted };
  }
}
