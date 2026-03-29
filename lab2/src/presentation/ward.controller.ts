import {
  Controller, Get, Post, Put, Delete,
  Param, Body, NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { WardService } from '../business-logic';

@ApiTags('wards')
@Controller('wards')
export class WardController {
  constructor(private readonly wardService: WardService) {}

  @Get()
  @ApiOperation({ summary: 'Get all wards' })
  async findAll() {
    return this.wardService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get ward by ID' })
  async findById(@Param('id') id: string) {
    const ward = await this.wardService.findById(id);
    if (!ward) throw new NotFoundException('Ward not found');
    return ward;
  }

  @Post()
  @ApiOperation({ summary: 'Create a ward' })
  async create(@Body() body: { name: string }) {
    return this.wardService.create(body);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a ward' })
  async update(@Param('id') id: string, @Body() body: { name?: string }) {
    const ward = await this.wardService.update(id, body);
    if (!ward) throw new NotFoundException('Ward not found');
    return ward;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a ward' })
  async remove(@Param('id') id: string) {
    const deleted = await this.wardService.delete(id);
    if (!deleted) throw new NotFoundException('Ward not found');
    return { deleted };
  }
}
