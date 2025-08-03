import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  async create(@Body() createAppointmentDto: CreateAppointmentDto) {
    const result = await this.appointmentsService.create(createAppointmentDto);
    if (!result.success) {
      throw new HttpException(result.message, HttpStatus.CONFLICT);
    }
    return result.appointment;
  }
}