import { IsNotEmpty, IsDate, IsString } from 'class-validator';

export class CreateAppointmentDto {
  @IsNotEmpty()
  doctorId: number;

  @IsDate()
  @IsNotEmpty()
  startTime: Date;

  @IsDate()
  @IsNotEmpty()
  endTime: Date;

  @IsString()
  @IsNotEmpty()
  patientName: string;
}