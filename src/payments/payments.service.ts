import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePaymentDto) {
    const { parent_id, player_id, payment_date, ...rest } = dto;

    const player = await this.prisma.players.findUnique({
      where: { id: player_id },
    });
    if (!player) throw new NotFoundException(`Player not found: ${player_id}`);

    const parent = await this.prisma.parents.findUnique({
      where: { id: parent_id },
    });
    if (!parent) throw new NotFoundException(`Parent not found: ${parent_id}`);

    return this.prisma.payments.create({
      data: {
        ...rest,
        parent_id,
        player_id,
        payment_date: new Date(payment_date),
      },
    });
  }

  async findAll() {
    return this.prisma.payments.findMany({
      include: {
        parent: true,
        player: true,
      },
    });
  }

  async findOne(id: number) {
    const payment = await this.prisma.payments.findUnique({
      where: { id },
      include: {
        parent: true,
        player: true,
      },
    });
    if (!payment) throw new NotFoundException(`Payment not found: ${id}`);
    return payment;
  }

  async update(id: number, dto: UpdatePaymentDto) {
    const existing = await this.prisma.payments.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Payment not found: ${id}`);

    if (dto.payment_date) {
      (dto as any).payment_date = new Date(dto.payment_date);
    }

    return this.prisma.payments.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    const existing = await this.prisma.payments.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Payment not found: ${id}`);

    await this.prisma.payments.delete({ where: { id } });
    return { message: 'Payment deleted' };
  }
}
