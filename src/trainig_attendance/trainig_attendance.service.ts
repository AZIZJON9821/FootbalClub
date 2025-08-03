import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTrainigAttendanceDto } from './dto/create-trainig_attendance.dto';
import { UpdateTrainigAttendanceDto } from './dto/update-trainig_attendance.dto';

@Injectable()
export class TrainigAttendanceService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTrainigAttendanceDto) {
    const { trainig_id, player_id, status } = dto;

    const trainig = await this.prisma.trainigs.findUnique({ where: { id: trainig_id } });
    if (!trainig) throw new NotFoundException(`Trening topilmadi: ID ${trainig_id}`);

    const player = await this.prisma.players.findUnique({ where: { id: player_id } });
    if (!player) throw new NotFoundException(`O'yinchi topilmadi: ID ${player_id}`);

    return this.prisma.trainig_Attendance.create({
      data: { trainig_id, player_id, status },
    });
  }

  async findAll() {
    return this.prisma.trainig_Attendance.findMany({
      include: { trainig: true, player: true },
    });
  }

  async findOne(id: number) {
    const record = await this.prisma.trainig_Attendance.findUnique({
      where: { id },
      include: { trainig: true, player: true },
    });
    if (!record) throw new NotFoundException(`Yozuv topilmadi: ID ${id}`);
    return record;
  }

  async update(id: number, dto: UpdateTrainigAttendanceDto) {
    const existing = await this.prisma.trainig_Attendance.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Yozuv topilmadi: ID ${id}`);

    return this.prisma.trainig_Attendance.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    const existing = await this.prisma.trainig_Attendance.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Yozuv topilmadi: ID ${id}`);

    return this.prisma.trainig_Attendance.delete({ where: { id } });
  }
}
