import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTeamDto) {
    const coach = await this.prisma.coaches.findUnique({
      where: { id: dto.coach_id },
    });

    if (!coach) {
      throw new NotFoundException(`Murabbiy topilmadi: coach_id = ${dto.coach_id}`);
    }

    return this.prisma.teams.create({
      data: {
        name: dto.name,
        coach_id: dto.coach_id,
        age_group: dto.age_group,
      },
    });
  }

  async findAll() {
    return this.prisma.teams.findMany({
      include: {
        coach: true,
        Matches: true,
        Trainigs: true,
        Team_Players: true,
      },
    });
  }

  async findOne(id: number) {
    const team = await this.prisma.teams.findUnique({
      where: { id },
      include: {
        coach: true,
        Matches: true,
        Trainigs: true,
        Team_Players: true,
      },
    });

    if (!team) {
      throw new NotFoundException(`Jamoa topilmadi: id = ${id}`);
    }

    return team;
  }

  async update(id: number, dto: UpdateTeamDto) {
    const team = await this.prisma.teams.findUnique({ where: { id } });

    if (!team) {
      throw new NotFoundException(`Jamoa topilmadi: id = ${id}`);
    }

    // Agar yangilashda coach_id bo‘lsa, uni tekshirish
    if (dto.coach_id) {
      const coach = await this.prisma.coaches.findUnique({
        where: { id: dto.coach_id },
      });

      if (!coach) {
        throw new NotFoundException(`Murabbiy topilmadi: coach_id = ${dto.coach_id}`);
      }
    }

    return this.prisma.teams.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    const team = await this.prisma.teams.findUnique({ where: { id } });

    if (!team) {
      throw new NotFoundException(`Jamoa topilmadi: id = ${id}`);
    }

    return this.prisma.teams.delete({ where: { id } });
  }
}
