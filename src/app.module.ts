import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategorieModule } from './categorie/categorie.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Categorie } from './categorie/entities/categorie-entity';
import { PersonneModule } from './personne/personne.module';
import { Personne } from './personne/entities/personne.entity';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';
import { RolesModule } from './roles/roles.module';
import { BoutiqueModule } from './boutique/boutique.module';
import { ClientModule } from './client/client.module';
import { CommandeModule } from './commande/commande.module';
import { ArticlesModule } from './articles/articles.module';
import { Boutique } from './boutique/entities/boutique.entity';
import { Commande } from './commande/entities/commande.entity';
import { Role } from './roles/entities/role.entity';
import { Client } from './client/entities/client.entity';
import { Article } from './articles/entities/article.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ServeStaticModule } from "@nestjs/serve-static";

import { join } from 'path';

@Module({
  //npm install typeorm @nestjs/typeorm mysql2
  //npm i --save @nestjs/config
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, "../public"),
      serveRoot: "/client" //APP_URL/client/images/nomfichier.jpg
    }),
    // ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: configService.get<"mysql" | "mariadb">("DB_TYPE"),
        host: configService.get<string>("DB_HOST"),
        port: configService.get<number>("DB_PORT"),
        username: configService.get<string>("DB_USER"),
        password: configService.get<string>("DB_PASS"),
        database: configService.get<string>("DB_NAME"),
        entities: [
          Categorie, 
          Personne, 
          User,
          Boutique,
          Commande,
          Role,
          Client,
          Article
        ],
        synchronize: false,
        // migrationsRun: true
      })
    }),
  CategorieModule,
  PersonneModule,
  UserModule,
  RolesModule,
  BoutiqueModule,
  ClientModule,
  CommandeModule,
  ArticlesModule
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

// Authentification:
//npm install bcrypt
//npm i bcrypt -D @types/bcrypt
//npm i @nestjs/jwt
//npm i @nestjs/passport passport passport-jwt
//npm i --save-dev @types/passport-local
//npm i --save-dev @types/passport-jwt

//npm i --save @nestjs/config
//npm i --save @nestjs/serve-static
