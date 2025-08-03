import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from '../entities/doctor.entity';

@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(Doctor)
    private doctorRepository: Repository<Doctor>,
  ) {}

  findAll() {
    return this.doctorRepository.find();
  }

  findAvailableSlots(doctorId: number) {
    // Simplified: Return mock slots (e.g., 9 AM - 5 PM with 1-hour gaps)
    const slots = [];
    const start = new Date();
    start.setHours(9, 0, 0, 0);
    const end = new Date();
    end.setHours(17, 0, 0, 0);
    while (start < end) {
      slots.push({ start: new Date(start), end: new Date(start.setHours(start.getHours() + 1)) });
    }
    return slots;
  }
}