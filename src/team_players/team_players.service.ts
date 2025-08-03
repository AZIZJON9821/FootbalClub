import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTeamPlayerDto } from './dto/create-team_player.dto';
import { UpdateTeamPlayerDto } from './dto/update-team_player.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TeamPlayersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTeamPlayerDto) {
    const { team_id, player_id, position } = dto;

    const team = await this.prisma.teams.findUnique({ where: { id: team_id } });
    if (!team) throw new NotFoundException(`Jamoa topilmadi (id: ${team_id})`);

    const player = await this.prisma.players.findUnique({ where: { id: player_id } });
    if (!player) throw new NotFoundException(`O‘yinchi topilmadi (id: ${player_id})`);

    return this.prisma.team_Players.create({
      data: { team_id, player_id, position },
      include: { team: true, player: true },
    });
  }

  async findAll() {
    return this.prisma.team_Players.findMany({
      include: { team: true, player: true },
    });
  }

  async findOne(id: number) {
    const teamPlayer = await this.prisma.team_Players.findUnique({
      where: { id },
      include: { team: true, player: true },
    });
    if (!teamPlayer) throw new NotFoundException(`Bog‘lanma topilmadi (id: ${id})`);
    return teamPlayer;
  }

  async update(id: number, dto: UpdateTeamPlayerDto) {
    const existing = await this.prisma.team_Players.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Yangilash uchun topilmadi (id: ${id})`);

    return this.prisma.team_Players.update({
      where: { id },
      data: dto,
      include: { team: true, player: true },
    });
  }

  async remove(id: number) {
    const existing = await this.prisma.team_Players.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`O‘chirish uchun topilmadi (id: ${id})`);

    return this.prisma.team_Players.delete({ where: { id } });
  }
}
