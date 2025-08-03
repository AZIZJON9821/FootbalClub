import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateNotificationDto) {
    const user = await this.prisma.user.findUnique({ where: { id: dto.user_id } });
    if (!user) {
      throw new NotFoundException(`Foydalanuvchi topilmadi: ID = ${dto.user_id}`);
    }

    return this.prisma.notification.create({
      data: {
        user_id: dto.user_id,
        title: dto.title,
        message: dto.message,
        is_read: dto.is_read,
      },
    });
  }

  async findAll() {
    return this.prisma.notification.findMany({
      include: { user: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const notification = await this.prisma.notification.findUnique({ where: { id } });
    if (!notification) {
      throw new NotFoundException('Bildirishnoma topilmadi');
    }
    return notification;
  }

  async update(id: number, dto: UpdateNotificationDto) {
    const exists = await this.prisma.notification.findUnique({ where: { id } });
    if (!exists) {
      throw new NotFoundException('Bildirishnoma topilmadi');
    }

    return this.prisma.notification.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    const exists = await this.prisma.notification.findUnique({ where: { id } });
    if (!exists) {
      throw new NotFoundException('Bildirishnoma topilmadi');
    }

    return this.prisma.notification.delete({ where: { id } });
  }

  async markAsRead(id: number) {
    const exists = await this.prisma.notification.findUnique({ where: { id } });
    if (!exists) {
      throw new NotFoundException('Bildirishnoma topilmadi');
    }

    return this.prisma.notification.update({
      where: { id },
      data: { is_read: true },
    });
  }
}
