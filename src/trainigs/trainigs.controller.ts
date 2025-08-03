import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { TrainigsService } from './trainigs.service';
import { CreateTrainigDto } from './dto/create-trainig.dto';
import { UpdateTrainigDto } from './dto/update-trainig.dto';

@Controller('trainigs')
export class TrainigsController {
  constructor(private readonly trainigsService: TrainigsService) {}

  @Post()
  create(@Body() dto: CreateTrainigDto) {
    return this.trainigsService.create(dto);
  }

  @Get()
  findAll() {
    return this.trainigsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.trainigsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTrainigDto) {
    return this.trainigsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.trainigsService.remove(id);
  }
}
