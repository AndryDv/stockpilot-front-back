import { Module } from '@nestjs/common';
import { ClientService } from './client.service';
import { ClientController } from './client.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './entities/client.entity';
import { Personne } from 'src/personne/entities/personne.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Client,
      Personne
    ])
  ],
  controllers: [ClientController],
  providers: [ClientService],
})
export class ClientModule {}
