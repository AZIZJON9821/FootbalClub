import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePlayerParentDto } from './dto/create-player_parent.dto';
import { UpdatePlayerParentDto } from './dto/update-player_parent.dto';

@Injectable()
export class PlayerParentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePlayerParentDto) {
    const { player_id, parent_id } = dto;

    const player = await this.prisma.players.findUnique({ where: { id: player_id } });
    if (!player) throw new NotFoundException(`Player not found (ID: ${player_id})`);

    const parent = await this.prisma.parents.findUnique({ where: { id: parent_id } });
    if (!parent) throw new NotFoundException(`Parent not found (ID: ${parent_id})`);

    return this.prisma.player_Parents.create({
      data: { player_id, parent_id },
    });
  }

  async findAll() {
    return this.prisma.player_Parents.findMany({
      include: {
        player: true,
        parent: true,
      },
    });
  }

  async findOne(id: number) {
    const record = await this.prisma.player_Parents.findUnique({
      where: { id },
      include: {
        player: true,
        parent: true,
      },
    });

    if (!record) throw new NotFoundException(`Relation not found (ID: ${id})`);
    return record;
  }

  async update(id: number, dto: UpdatePlayerParentDto) {
    const exists = await this.prisma.player_Parents.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException(`Relation not found (ID: ${id})`);

    return this.prisma.player_Parents.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    const exists = await this.prisma.player_Parents.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException(`Relation not found (ID: ${id})`);

    return this.prisma.player_Parents.delete({ where: { id } });
  }
}
