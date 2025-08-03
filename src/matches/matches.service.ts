import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MatchesService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateMatchDto) {
    const team = await this.prismaService.teams.findUnique({
      where: { id: dto.team_id },
    });

    if (!team) {
      throw new NotFoundException(`Jamoa topilmadi: team_id = ${dto.team_id}`);
    }

    return this.prismaService.matches.create({
      data: {
        team_id: dto.team_id,
        opponent: dto.opponent,
        match_Date: new Date(dto.match_Date),
        location: dto.location,
        result: dto.result,
      },
    });
  }

  async findAll() {
    return this.prismaService.matches.findMany({
      include: {
        team: true,
        Match_Status: true,
      },
    });
  }

  async findOne(id: number) {
    const match = await this.prismaService.matches.findUnique({
      where: { id },
      include: {
        team: true,
        Match_Status: true,
      },
    });

    if (!match) {
      throw new NotFoundException(`Match topilmadi: id = ${id}`);
    }

    return match;
  }

  async update(id: number, dto: UpdateMatchDto) {
    const match = await this.prismaService.matches.findUnique({ where: { id } });
    if (!match) {
      throw new NotFoundException(`Match topilmadi: id = ${id}`);
    }

    // Agar team_id update bo'layotgan bo'lsa — validatsiya qilamiz
    if (dto.team_id) {
      const team = await this.prismaService.teams.findUnique({
        where: { id: dto.team_id },
      });

      if (!team) {
        throw new NotFoundException(`Jamoa topilmadi: team_id = ${dto.team_id}`);
      }
    }

    return this.prismaService.matches.update({
      where: { id },
      data: {
        team_id: dto.team_id,
        opponent: dto.opponent,
  match_Date: dto.match_Date ? new Date(dto.match_Date) : undefined,
        location: dto.location,
        result: dto.result,
      },
    });
  }

  async remove(id: number) {
    const match = await this.prismaService.matches.findUnique({ where: { id } });

    if (!match) {
      throw new NotFoundException(`Match topilmadi: id = ${id}`);
    }

    return this.prismaService.matches.delete({ where: { id } });
  }
}
