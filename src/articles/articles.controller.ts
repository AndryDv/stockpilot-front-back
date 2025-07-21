import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { EditFileName } from 'src/interceptor/FileInterceptor';

@ApiTags("articles")
@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        nomArticle: { type: "string" },
        prix: { type: "number" },
        quantite: { type: "number" },
        description: { type: "string" },
        images: { type: "file" },
        categories: { type: "number" },
        personne: { type: "number" }
      }
    }
  })
  @UseInterceptors(FileInterceptor("images", {
    storage: diskStorage({
      destination: "./public/images",
      filename: EditFileName
    })
  }))
  create(@Body() createArticleDto: CreateArticleDto, @UploadedFile() file: Express.Multer.File) {
    const dataArticle = {
      ...createArticleDto,
      images: file ? file.filename : null
    }
    return this.articlesService.create(dataArticle);
  }

  @Get()
  findAll() {
    return this.articlesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.articlesService.findOne(+id);
  }

  @Patch(':id')
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        nomArticle: { type: "string" },
        prix: { type: "number" },
        quantite: { type: "number" },
        description: { type: "string" },
        images: { type: "file" },
        categories: { type: "number" },
        personne: { type: "number" }
      }
    }
  })
  @UseInterceptors(FileInterceptor("images", {
    storage: diskStorage({
      destination: "./public/images",
      filename: EditFileName
    })
  }))
  async update(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto, @UploadedFile() file: Express.Multer.File) {
    const getArticle = await this.articlesService.findOne(+id)

    const dataArticle = {
      ...updateArticleDto,
      images: file ? file.filename : getArticle.images
    }
    return this.articlesService.update(+id, dataArticle);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.articlesService.remove(+id);
  }
}
