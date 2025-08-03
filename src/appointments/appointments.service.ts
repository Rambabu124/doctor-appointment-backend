import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from '../entities/appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepository: Repository<Appointment>,
  ) {}

  async create(createAppointmentDto: CreateAppointmentDto) {
    const { doctorId, startTime, endTime } = createAppointmentDto;

    // Check for overlapping appointments
    const overlapping = await this.appointmentRepository
      .createQueryBuilder('appointment')
      .where('appointment.doctorId = :doctorId', { doctorId })
      .andWhere('appointment.endTime > :startTime', { startTime })
      .andWhere('appointment.startTime < :endTime', { endTime })
      .getOne();

    if (overlapping) {
      return { success: false, message: 'Time slot is already booked' };
    }

    const appointment = this.appointmentRepository.create(createAppointmentDto);
    await this.appointmentRepository.save(appointment);
    return { success: true, appointment };
  }
}