import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, UseGuards } from '@nestjs/common';
import { PersonneService } from './personne.service';
import { CreatePersonneDto } from './dto/create-personne.dto';
import { UpdatePersonneDto } from './dto/update-personne.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { FileInterceptor, NoFilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { EditFileName } from 'src/interceptor/FileInterceptor';
import { JwtAuthGuard } from 'src/user/guard/jwt.guard';
import { RoleGuard } from 'src/user/guard/role.guard';
import { Roles } from 'src/user/guard/role';

@ApiBearerAuth()
@ApiTags("personne")
@Controller('personne')
export class PersonneController {
  constructor(private readonly personneService: PersonneService) {}

  @Post()
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        nom: {type: "string"},
        prenom: {type: "string"},
        adresse: {type: "string"},
        contact: {type: "string"},
        images: {type: "file"},
        user: {type: "number"}
      }
    }
  })
  @UseInterceptors(FileInterceptor("images", {
    storage: diskStorage({
      destination: "./public/images",
      filename: EditFileName
    })
  }))
  create(@Body() createPersonneDto: CreatePersonneDto, @UploadedFile() file: Express.Multer.File) {
    const dataPerso = {
      ...createPersonneDto,
      images: file ? file.filename : null
    }
    return this.personneService.create(dataPerso);
  }

  @Get()
  @UseGuards(RoleGuard, JwtAuthGuard)
  // @UseGuards(JwtAuthGuard)
  @Roles("admin")
  findAll() {
    return this.personneService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string) {
    return this.personneService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        nom: {type: "string"},
        prenom: {type: "string"},
        adresse: {type: "string"},
        contact: {type: "string"},
        images: {type: "file"},
        user: {type: "number"}
      }
    }
  })
  @UseInterceptors(FileInterceptor("images", {
    storage: diskStorage({
      destination: "./public/images",
      filename: EditFileName
    })
  }))
  async update(@Param('id') id: string, @Body() updatePersonneDto: UpdatePersonneDto, @UploadedFile() file: Express.Multer.File) {
    const getPerso = await this.personneService.findOne(+id)

    const dataPerso = {
      ...updatePersonneDto,
      images: file ? file.filename : getPerso.images
    }
    return this.personneService.update(+id, dataPerso);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.personneService.remove(+id);
  }
}
