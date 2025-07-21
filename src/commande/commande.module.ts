import { Module } from '@nestjs/common';
import { CommandeService } from './commande.service';
import { CommandeController } from './commande.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Commande } from './entities/commande.entity';
import { Article } from 'src/articles/entities/article.entity';
import { Client } from 'src/client/entities/client.entity';
import { Categorie } from 'src/categorie/entities/categorie-entity';
import { Personne } from 'src/personne/entities/personne.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Commande,
      Article,
      Client,
      Categorie,
      Personne
    ])
  ],
  controllers: [CommandeController],
  providers: [CommandeService],
})
export class CommandeModule {}
