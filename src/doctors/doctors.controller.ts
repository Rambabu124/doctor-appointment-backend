import { Controller, Get, Param } from '@nestjs/common';
import { DoctorsService } from './doctors.service';

@Controller('doctors')
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  @Get()
  findAll() {
    return this.doctorsService.findAll();
  }

  @Get(':id/slots')
  findAvailableSlots(@Param('id') id: number) {
    return this.doctorsService.findAvailableSlots(+id);
  }
}