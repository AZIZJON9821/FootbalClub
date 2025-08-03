import { PartialType } from '@nestjs/mapped-types';
import { CreatePerformanceScoreDto } from './create-performance_score.dto';

export class UpdatePerformanceScoreDto extends PartialType(CreatePerformanceScoreDto) {}
