import { PartialType } from '@nestjs/mapped-types';
import { CreateTrainigDto } from './create-trainig.dto';

export class UpdateTrainigDto extends PartialType(CreateTrainigDto) {}
