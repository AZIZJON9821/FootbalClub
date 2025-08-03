import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateInjuryDto } from './dto/create-injury.dto';
import { UpdateInjuryDto } from './dto/update-injury.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InjuriesService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateInjuryDto) {
    const player = await this.prismaService.players.findUnique({
      where: { id: dto.player_id },
    });

    if (!player) {
      throw new NotFoundException('Bunday player mavjud emas');
    }

    const injuryDate = new Date(dto.injury_date);
    const recoveryDate = new Date(dto.recovery_date);

    if (injuryDate > recoveryDate) {
      throw new BadRequestException(
        'Jarohat sanasi tiklanish sanasidan oldin bo‘lishi kerak',
      );
    }

    const injury = await this.prismaService.injuries.create({
      data: {
        player_id: dto.player_id,
        description: dto.description,
        injury_date: injuryDate,
        recovery_date: recoveryDate,
      },
    });

    return {
      message: 'Jarohat muvaffaqiyatli qo‘shildi',
      data: injury,
    };
  }

  async findAll() {
    return await this.prismaService.injuries.findMany({
      include: { player: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const injury = await this.prismaService.injuries.findUnique({
      where: { id },
      include: { player: true },
    });

    if (!injury) {
      throw new NotFoundException('Jarohat topilmadi');
    }

    return injury;
  }

  async update(id: number, updateDto: UpdateInjuryDto) {
    const injury = await this.prismaService.injuries.findUnique({
      where: { id },
    });

    if (!injury) {
      throw new NotFoundException('Jarohat topilmadi');
    }

    if (
      updateDto.injury_date &&
      updateDto.recovery_date &&
      new Date(updateDto.injury_date) > new Date(updateDto.recovery_date)
    ) {
      throw new BadRequestException(
        'Jarohat sanasi tiklanish sanasidan oldin bo‘lishi kerak',
      );
    }

    return await this.prismaService.injuries.update({
      where: { id },
      data: {
        ...updateDto,
        injury_date: updateDto.injury_date
          ? new Date(updateDto.injury_date)
          : undefined,
        recovery_date: updateDto.recovery_date
          ? new Date(updateDto.recovery_date)
          : undefined,
      },
    });
  }

  async remove(id: number) {
    const injury = await this.prismaService.injuries.findUnique({
      where: { id },
    });

    if (!injury) {
      throw new NotFoundException('Jarohat topilmadi');
    }

    await this.prismaService.injuries.delete({ where: { id } });

    return {
      message: 'Jarohat muvaffaqiyatli o‘chirildi',
    };
  }
}
