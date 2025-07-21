import { Body, Controller, Delete, Get, Param, Patch, Post, UseInterceptors } from '@nestjs/common';
import { CategorieService } from './categorie.service';
import { CatDto } from './dto/create.categorie.dto';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { NoFilesInterceptor } from '@nestjs/platform-express';

@ApiTags("Categorie")
@Controller('categorie')
export class CategorieController {
    constructor(
        private catServices: CategorieService
    ){}

    @Post()
    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema:{
            type: "object",
            properties:{
                nomCat: {type: "string"},
                description: {type: "string"},
                vendeur: {type: "number"}
            }
        }
    })
    @UseInterceptors(NoFilesInterceptor())
    create(@Body() data: CatDto) {
        return this.catServices.create(data)
    }

    @Get()
    findAll(){
        return this.catServices.findAll()
    }

    @Get(":id")
    findOne(@Param("id") id: string){
        return this.catServices.findOne(+id)
    }

    @Patch(":id")
    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema:{
            type: "object",
            properties:{
                nomCat: {type: "string"},
                description: {type: "string"},
                vendeur: {type: "number"}
            }
        }
    })
    @UseInterceptors(NoFilesInterceptor())
    update(@Param("id") id: string, @Body() data:CatDto){
        return this.catServices.update(+id, data)
    }

    @Delete(":id")
    remove(@Param("id") id: string){
        return this.catServices.remove(+id)
    }
}

