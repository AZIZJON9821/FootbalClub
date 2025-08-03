import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { PerformanceScoreService } from './performance_score.service';
import { CreatePerformanceScoreDto } from './dto/create-performance_score.dto';
import { UpdatePerformanceScoreDto } from './dto/update-performance_score.dto';

@Controller('performance-score')
export class PerformanceScoreController {
  constructor(private readonly performanceScoreService: PerformanceScoreService) {}

  @Post()
  create(@Body() dto: CreatePerformanceScoreDto) {
    return this.performanceScoreService.create(dto);
  }

  @Get()
  findAll() {
    return this.performanceScoreService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.performanceScoreService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePerformanceScoreDto) {
    return this.performanceScoreService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.performanceScoreService.remove(id);
  }
}
