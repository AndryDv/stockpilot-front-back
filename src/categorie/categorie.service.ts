import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Categorie } from './entities/categorie-entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CatDto } from './dto/create.categorie.dto';

@Injectable()
export class CategorieService {
    constructor(
        @InjectRepository(Categorie)
        private catRepo: Repository<Categorie>
    ){}

    async create(data: CatDto) {
        const {nomCat, vendeur} = data

        const getCat = await this.catRepo.findOneBy({vendeur: +vendeur, nomCat: nomCat})
        if(getCat) throw new NotFoundException("Categorie déjà exite");

        const setCat = this.catRepo.create({
            ...data,
            // nomCat: "Mofo"
        })

        const saveCat = await this.catRepo.save(setCat)
        return saveCat
    }

    async findAll(){
        try{
            const getCat = await this.catRepo.find({
                relations:["vendeur", "articles", "commande"]
            });
            return getCat
        }
        catch(error){
            throw new NotFoundException("Categorie not found")
        }
    }

    async findOne(id:number){
        try{
            const getCat = await this.catRepo.findOne({
                where: {id},
                relations:["vendeur", "articles", "commande"]
            });
            return getCat
        }
        catch(error){
            throw new NotFoundException("Categorie not found")
        }
    }

    async update(id:number, data:CatDto){
        const getCat = this.findOne(id)
        if(!getCat) throw new BadRequestException("id cat not found")

        await this.catRepo.update(id, data)
        return getCat
    }

    async remove(id:number){
        await this.catRepo.delete(id)
        console.log(id)
    }
}