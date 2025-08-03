import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { CreateCoachDto } from './dto/create-coach.dto';
import { UpdateCoachDto } from './dto/update-coach.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CoachesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createCoachDto: CreateCoachDto) {
    const { user_id, license_no, experiense } = createCoachDto;
    const numericUserId = Number(user_id);

    const user = await this.prisma.user.findUnique({
      where: { id: numericUserId },
    });

    if (!user) {
      throw new NotFoundException(
        `Foydalanuvchi topilmadi: user_id = ${numericUserId}`,
      );
    }

    return this.prisma.coaches.create({
      data: {
        user_id: numericUserId,
        license_no,
        experiense,
      },
    });
  }

  async findAll() {
    return this.prisma.coaches.findMany({
      include: {
        user: true,
        Teams: true,
        Performance_Score: true,
      },
    });
  }

  async findOne(id: number) {
    const coach = await this.prisma.coaches.findUnique({
      where: { id },
      include: {
        user: true,
        Teams: true,
        Performance_Score: true,
      },
    });

    if (!coach) {
      throw new NotFoundException(`Coach topilmadi: id = ${id}`);
    }

    return coach;
  }

  async update(id: number, updateCoachDto: UpdateCoachDto) {
    const coach = await this.prisma.coaches.findUnique({ where: { id } });

    if (!coach) {
      throw new NotFoundException(`Coach topilmadi: id = ${id}`);
    }

    return this.prisma.coaches.update({
      where: { id },
      data: updateCoachDto,
    });
  }

  async remove(id: number) {
    const coach = await this.prisma.coaches.findUnique({ where: { id } });

    if (!coach) {
      throw new NotFoundException(`Coach topilmadi: id = ${id}`);
    }

    return this.prisma.coaches.delete({ where: { id } });
  }
}
