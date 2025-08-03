import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePerformanceScoreDto } from './dto/create-performance_score.dto';
import { UpdatePerformanceScoreDto } from './dto/update-performance_score.dto';

@Injectable()
export class PerformanceScoreService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePerformanceScoreDto) {
    const { player_id, coach_id, date, discipline, physical, technique, notes } = dto;

    const player = await this.prisma.players.findUnique({ where: { id: player_id } });
    if (!player) {
      throw new NotFoundException(`Player topilmadi: ID = ${player_id}`);
    }

    const coach = await this.prisma.coaches.findUnique({ where: { id: coach_id } });
    if (!coach) {
      throw new NotFoundException(`Coach topilmadi: ID = ${coach_id}`);
    }

    return this.prisma.performance_Score.create({
      data: {
        player_id,
        coach_id,
        date: new Date(date),
        discipline,
        physical,
        technique,
        notes,
      },
    });
  }

  async findAll() {
    return this.prisma.performance_Score.findMany({
      include: {
        player: true,
        coach: true,
      },
    });
  }

  async findOne(id: number) {
    const score = await this.prisma.performance_Score.findUnique({
      where: { id },
      include: {
        player: true,
        coach: true,
      },
    });

    if (!score) {
      throw new NotFoundException(`Performance Score topilmadi: ID = ${id}`);
    }

    return score;
  }

  async update(id: number, dto: UpdatePerformanceScoreDto) {
    const existing = await this.prisma.performance_Score.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Performance Score topilmadi: ID = ${id}`);
    }

    return this.prisma.performance_Score.update({
      where: { id },
      data: {
        ...dto,
        date: dto.date ? new Date(dto.date) : undefined,
      },
    });
  }

  async remove(id: number) {
    const existing = await this.prisma.performance_Score.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Performance Score topilmadi: ID = ${id}`);
    }

    return this.prisma.performance_Score.delete({ where: { id } });
  }
}
