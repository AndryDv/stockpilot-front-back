import { Module } from '@nestjs/common';
import { PersonneService } from './personne.service';
import { PersonneController } from './personne.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Personne } from './entities/personne.entity';
import { User } from 'src/user/entities/user.entity';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Personne,
      User
    ])
  ],
  controllers: [PersonneController],
  providers: [PersonneService, JwtService],
})
export class PersonneModule {}
