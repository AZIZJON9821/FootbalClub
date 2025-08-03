import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateParentDto } from './dto/create-parent.dto';
import { UpdateParentDto } from './dto/update-parent.dto';

@Injectable()
export class ParentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateParentDto) {
    const { user_id, relation } = dto;

    const user = await this.prisma.user.findUnique({ where: { id: user_id } });
    if (!user) {
      throw new NotFoundException(`User topilmadi: ID = ${user_id}`);
    }

    return this.prisma.parents.create({
      data: {
        user_id,
        relation,
      },
    });
  }

  async findAll() {
    return this.prisma.parents.findMany({
      include: {
        user: true,
        Player_Parents: true,
        Payments: true,
      },
    });
  }

  async findOne(id: number) {
    const parent = await this.prisma.parents.findUnique({
      where: { id },
      include: {
        user: true,
        Player_Parents: true,
        Payments: true,
      },
    });

    if (!parent) {
      throw new NotFoundException(`Parent topilmadi: ID = ${id}`);
    }

    return parent;
  }

  async update(id: number, dto: UpdateParentDto) {
    const existing = await this.prisma.parents.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Parent topilmadi: ID = ${id}`);
    }

    return this.prisma.parents.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    const existing = await this.prisma.parents.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Parent topilmadi: ID = ${id}`);
    }

    return this.prisma.parents.delete({ where: { id } });
  }
}
