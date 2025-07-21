import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { Personne } from 'src/personne/entities/personne.entity';
import { User } from 'src/user/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Role,
      Personne,
      User
    ])
  ],
  controllers: [RolesController],
  providers: [RolesService],
})
export class RolesModule {}
