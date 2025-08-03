import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TrainigAttendanceService } from './trainig_attendance.service';
import { CreateTrainigAttendanceDto } from './dto/create-trainig_attendance.dto';
import { UpdateTrainigAttendanceDto } from './dto/update-trainig_attendance.dto';

@Controller('trainig-attendance')
export class TrainigAttendanceController {
  constructor(private readonly service: TrainigAttendanceService) {}

  @Post()
  create(@Body() dto: CreateTrainigAttendanceDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTrainigAttendanceDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
