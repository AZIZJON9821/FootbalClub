import { PartialType } from '@nestjs/mapped-types';
import { CreatePlayerPhotoDto } from './create-player_photo.dto';

export class UpdatePlayerPhotoDto extends PartialType(CreatePlayerPhotoDto) {}
