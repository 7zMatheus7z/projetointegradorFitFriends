import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js'; // Removido .js
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { useContainer } from 'class-validator';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  // 1. Habilita validação automática dos DTOs em todas as rotas
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove propriedades que não estão no DTO
      forbidNonWhitelisted: true, // Lança erro se enviarem campos extras
      transform: true, // Converte os tipos dos DTOs automaticamente
    }),
  );

  // 2. Permite a comunicação com o Frontend
  app.enableCors();

  app.setGlobalPrefix('api');

  const config = new DocumentBuilder()
    .setTitle('API FitFriends')
    .setDescription('Documentação da API do projeto integrador.')
    .setVersion('1.0')
    .addTag('usuarios', 'Endpoints de gerenciamento de usuários')
    .addTag('pessoas', 'Endpoints da tabela de pessoas')
    .addTag('treinos', 'Endpoints de gerenciamento e registros de treinos')
    .addTag('esportes', 'Endpoints de modalidades esportivas')
    .addTag('parceiros', 'Endpoints de parceiros cadastrados')
    .addTag('receitas', 'Endpoints de receitas saudáveis')
    .addTag('timeline', 'Endpoints da timeline (feed de postagens)')
    .addTag('comentarios', 'Endpoints de comentários das postagens')
    .addTag('curtidas', 'Endpoints de controle e registro de curtidas')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document); // Swagger acessível em /docs

  // 5. Inicialização do Servidor
  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`Servidor rodando em: http://localhost:${port}/api`);
  console.log(`Swagger disponível em: http://localhost:${port}/docs`);
}

await bootstrap();