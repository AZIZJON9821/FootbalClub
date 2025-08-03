import {
  Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe
} from '@nestjs/common';
import { PlayerParentService } from './player_parent.service';
import { CreatePlayerParentDto } from './dto/create-player_parent.dto';
import { UpdatePlayerParentDto } from './dto/update-player_parent.dto';

@Controller('player-parent')
export class PlayerParentController {
  constructor(private readonly service: PlayerParentService) {}

  @Post()
  create(@Body() dto: CreatePlayerParentDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePlayerParentDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
