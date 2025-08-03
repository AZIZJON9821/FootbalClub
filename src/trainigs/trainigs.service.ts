import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTrainigDto } from './dto/create-trainig.dto';
import { UpdateTrainigDto } from './dto/update-trainig.dto';

@Injectable()
export class TrainigsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTrainigDto) {
    const team = await this.prisma.teams.findUnique({ where: { id: dto.team_id } });
    if (!team) {
      throw new NotFoundException(`Team topilmadi: ID = ${dto.team_id}`);
    }

    return this.prisma.trainigs.create({
      data: {
        team_id: dto.team_id,
        date: new Date(dto.date),
        time: new Date(dto.time),
        location: dto.location,
        topic: dto.topic,
      },
    });
  }

  async findAll() {
    return this.prisma.trainigs.findMany({
      include: {
        team: true,
        Trainig_Attendance: true,
      },
    });
  }

  async findOne(id: number) {
    const trainig = await this.prisma.trainigs.findUnique({
      where: { id },
      include: {
        team: true,
        Trainig_Attendance: true,
      },
    });

    if (!trainig) {
      throw new NotFoundException(`Trainig topilmadi: ID = ${id}`);
    }

    return trainig;
  }

  async update(id: number, dto: UpdateTrainigDto) {
    const existing = await this.prisma.trainigs.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Trainig topilmadi: ID = ${id}`);
    }

    return this.prisma.trainigs.update({
      where: { id },
      data: {
        ...dto,
        date: dto.date ? new Date(dto.date) : undefined,
        time: dto.time ? new Date(dto.time) : undefined,
      },
    });
  }

  async remove(id: number) {
    const trainig = await this.prisma.trainigs.findUnique({ where: { id } });
    if (!trainig) {
      throw new NotFoundException(`Trainig topilmadi: ID = ${id}`);
    }

    return this.prisma.trainigs.delete({ where: { id } });
  }
}
