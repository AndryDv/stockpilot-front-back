import { Module } from '@nestjs/common';
import { BoutiqueService } from './boutique.service';
import { BoutiqueController } from './boutique.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Boutique } from './entities/boutique.entity';
import { Personne } from 'src/personne/entities/personne.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Boutique,
      Personne
    ])
  ],
  controllers: [BoutiqueController],
  providers: [BoutiqueService],
})
export class BoutiqueModule {}
