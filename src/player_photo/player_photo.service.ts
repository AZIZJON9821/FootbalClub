import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePlayerPhotoDto } from './dto/create-player_photo.dto';
import { UpdatePlayerPhotoDto } from './dto/update-player_photo.dto';

@Injectable()
export class PlayerPhotoService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreatePlayerPhotoDto, photo_url: string) {
    const playerId = Number(dto.player_id);

    if (!photo_url || photo_url.trim() === '') {
      throw new BadRequestException('Rasm yuborilishi shart (photo_url)');
    }

    const player = await this.prismaService.players.findUnique({
      where: { id: playerId },
    });

    if (!player) {
      throw new NotFoundException(`O'yinchi topilmadi: player_id = ${playerId}`);
    }

    const photo = await this.prismaService.player_Photo.create({
      data: {
        player_id: playerId,
        photo_url,
      },
    });

    return {
      message: 'O‘yinchi rasmi qo‘shildi ✅',
      data: photo,
    };
  }

  async findAll() {
    return await this.prismaService.player_Photo.findMany({
      include: { player: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const photo = await this.prismaService.player_Photo.findUnique({
      where: { id },
      include: { player: true },
    });

    if (!photo) {
      throw new NotFoundException('Rasm topilmadi');
    }

    return photo;
  }

async update(id: number, dto: UpdatePlayerPhotoDto, photo_url?: string) {
  const data: any = {
    ...dto,
  };

  if (dto.player_id) {
    data.player_id = Number(dto.player_id); // 👈 bu yerda int ga aylantiryapmiz
  }

  if (photo_url) {
    data.photo_url = photo_url;
  }

  return await this.prismaService.player_Photo.update({
    where: { id },
    data,
  });
}


  async remove(id: number) {
    const photo = await this.prismaService.player_Photo.findUnique({
      where: { id },
    });

    if (!photo) {
      throw new NotFoundException('Rasm topilmadi');
    }

    await this.prismaService.player_Photo.delete({ where: { id } });

    return { message: 'Rasm o‘chirildi ❌' };
  }
}
