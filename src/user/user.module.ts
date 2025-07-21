import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { PersonneService } from 'src/personne/personne.service';
import { Personne } from 'src/personne/entities/personne.entity';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategie/jwt.strategy';
import { RolesService } from 'src/roles/roles.service';
import { Role } from 'src/roles/entities/role.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([
      User,
      Personne,
      Role
    ]),
    PassportModule.register({
      defaultStrategy: "jwt"
    }),
    JwtModule.registerAsync({
      useFactory: async () => ({
        secret: process.env.JWT_SECRET,
        signOptions: {expiresIn: "10h"}
      })
    })
  ],
  controllers: [UserController],
  providers: [UserService, PersonneService, JwtStrategy, RolesService],
})
export class UserModule {}
