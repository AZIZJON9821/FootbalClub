import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { PlayerPhotoService } from './player_photo.service';
import { CreatePlayerPhotoDto } from './dto/create-player_photo.dto';
import { UpdatePlayerPhotoDto } from './dto/update-player_photo.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import {
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Player Photo 📸')
@Controller('player-photo')
export class PlayerPhotoController {
  constructor(private readonly playerPhotoService: PlayerPhotoService) {}

  @Post()
  @ApiOperation({ summary: 'Yangi o‘yinchi rasmi yuklash' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        player_id: { type: 'integer' },
        photo_url: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'O‘yinchi rasmi muvaffaqiyatli yaratildi 🎉',
  })
  @UseInterceptors(
    FileInterceptor('photo_url', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueName = `${Date.now()}-${Math.round(
            Math.random() * 1e9,
          )}${extname(file.originalname)}`;
          cb(null, uniqueName);
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
    }),
  )
  create(
    @UploadedFile() file: Express.Multer.File,
    @Body() createPlayerPhotoDto: CreatePlayerPhotoDto,
  ) {
    const photo_url = file?.filename;
    return this.playerPhotoService.create(createPlayerPhotoDto, photo_url);
  }

  @Get()
  findAll() {
    return this.playerPhotoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.playerPhotoService.findOne(+id);
  }

 @Patch(':id')
@UseInterceptors(
  FileInterceptor('photo_url', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${Math.round(
          Math.random() * 1e9,
        )}${extname(file.originalname)}`;
        cb(null, uniqueName);
      },
    }),
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  }),
)
@ApiConsumes('multipart/form-data')
@ApiBody({
  schema: {
    type: 'object',
    properties: {
      player_id: { type: 'integer', example: 1 },
      photo_url: { type: 'string', format: 'binary' },
    },
  },
})
update(
  @Param('id') id: string,
  @Body() updatePlayerPhotoDto: UpdatePlayerPhotoDto,
  @UploadedFile() file: Express.Multer.File,
) {
  const photo_url = file?.filename;
  return this.playerPhotoService.update(+id, updatePlayerPhotoDto, photo_url);
}


  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.playerPhotoService.remove(+id);
  }
}
