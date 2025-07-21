import { Module } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { ArticlesController } from './articles.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Article } from './entities/article.entity';
import { Categorie } from 'src/categorie/entities/categorie-entity';
import { Personne } from 'src/personne/entities/personne.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Article,
      Categorie,
      Personne
    ])
  ],
  controllers: [ArticlesController],
  providers: [ArticlesService],
})
export class ArticlesModule {}
