import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // app.useGlobalPipes(
  //   new ValidationPipe({
  //     whitelist: true,
  //     forbidNonWhitelisted: true,
  //     transform: true
  //   })
  // )

  app.enableCors();
  const config = new DocumentBuilder()
  .setTitle("Stockpilot project")
  .setDescription("StockPilot api description")
  .setVersion("1.0")
  .addBearerAuth()
  .addTag("Stockpilot")
  .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("docs-api", app, document)

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();

//npm i --save @nestjs/swagger
//npm i -D @types/multer
//nest g res personne --no-spec