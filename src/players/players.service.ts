import {
  BadRequestException,
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';

@Injectable()
export class PlayersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePlayerDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: dto.user_id },
    });

    if (!user) {
      throw new BadRequestException(
        `Foydalanuvchi topilmadi: user_id = ${dto.user_id}`,
      );
    }

    const birthDate = new Date(dto.birth_date);

    return this.prisma.players.create({
      data: {
        user_id: dto.user_id,
        birth_date: birthDate,
        position: dto.position,
        jersey_no: dto.jersey_no,
      },
    });
  }

  async findAll() {
    return this.prisma.players.findMany({
      include: {
        user: true,
        Performance_Score: true,
        Player_Parents: true,
        Team_Players: true,
        Trainig_Attendance: true,
        Payments: true,
        Match_Status: true,
        Injuries: true,
        Player_Photo: true,
      },
    });
  }

  async findOne(id: number) {
    const player = await this.prisma.players.findUnique({
      where: { id },
      include: {
        user: true,
        Performance_Score: true,
        Player_Parents: true,
        Team_Players: true,
        Trainig_Attendance: true,
        Payments: true,
        Match_Status: true,
        Injuries: true,
        Player_Photo: true,
      },
    });

    if (!player) {
      throw new NotFoundException(`O‘yinchi topilmadi: id = ${id}`);
    }

    return player;
  }

  async update(id: number, dto: UpdatePlayerDto) {
    const player = await this.prisma.players.findUnique({ where: { id } });

    if (!player) {
      throw new NotFoundException(`O‘yinchi topilmadi: id = ${id}`);
    }

    return this.prisma.players.update({
      where: { id },
      data: {
        ...dto,
        birth_date: dto.birth_date ? new Date(dto.birth_date) : undefined,
      },
    });
  }

  async remove(id: number) {
    const player = await this.prisma.players.findUnique({ where: { id } });

    if (!player) {
      throw new NotFoundException(`O‘yinchi topilmadi: id = ${id}`);
    }

    return this.prisma.players.delete({ where: { id } });
  }
}
