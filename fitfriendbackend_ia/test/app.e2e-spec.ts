import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { DataSource } from 'typeorm';
import { useContainer } from 'class-validator';
import { AppModule } from './../src/app.module.js';
import { Postagem } from './../src/modules/timeline/entities/postagem.entity.js';
import { Usuario } from './../src/modules/usuarios/usuario.entity.js';

describe('FitFriends API Integration (e2e)', () => {
  let app: INestApplication<App>;
  let dataSource: DataSource;
  let createdUserId: string | null = null;
  let createdPostId: number | null = null;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    useContainer(app.select(AppModule), { fallbackOnErrors: true });
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    app.enableCors();
    app.setGlobalPrefix('api');
    await app.init();

    dataSource = app.get(DataSource);
  });

  afterEach(async () => {
    if (dataSource?.isInitialized) {
      if (createdPostId !== null) {
        await dataSource.getRepository(Postagem).delete({ id: createdPostId });
        createdPostId = null;
      }
      if (createdUserId !== null) {
        await dataSource.getRepository(Usuario).delete({ id: createdUserId });
        createdUserId = null;
      }
    }
    await app.close();
  });

  it('fluxo completo com MySQL: cadastro -> login -> timeline -> treinos CRUD', async () => {
    const email = `e2e_${Date.now()}@fitfriends.com`;

    // 1. Cadastro
    const cadRes = await request(app.getHttpServer())
      .post('/api/usuarios')
      .send({
        nome: 'Teste E2E',
        idade: 28,
        cidade: 'Bauru',
        email,
        telefone: '(14) 99999-8888',
        senha: 'Senha123',
        endereco: 'Rua Teste, 100',
      })
      .expect(201);

    expect(cadRes.body.id).toBeTruthy();
    createdUserId = cadRes.body.id;

    // 2. Login inválido
    const badLogin = await request(app.getHttpServer())
      .post('/api/usuarios/login')
      .send({ email, senha: 'errada' })
      .expect(200);
    expect(badLogin.body.usuario).toBeNull();

    // 3. Login válido
    const okLogin = await request(app.getHttpServer())
      .post('/api/usuarios/login')
      .send({ email, senha: 'Senha123' })
      .expect(200);
    expect(okLogin.body.usuario.id).toBe(createdUserId);
    expect(okLogin.body.usuario.nome).toBe('Teste E2E');

    // 4. Timeline inicial e criação de postagem
    const initialFeed = await request(app.getHttpServer()).get('/api/timeline').expect(200);
    expect(Array.isArray(initialFeed.body)).toBe(true);

    const postRes = await request(app.getHttpServer())
      .post('/api/timeline')
      .send({ usuarioId: createdUserId, conteudo: 'Corrida 5km concluída!' })
      .expect(201);
    createdPostId = postRes.body.id;
    expect(postRes.body.autor).toBe('Teste E2E');

    const updatedFeed = await request(app.getHttpServer()).get('/api/timeline').expect(200);
    expect(updatedFeed.body.length).toBe(initialFeed.body.length + 1);

    // 4.1 Pessoas sincronizadas e comentários na postagem
    const pessoasRes = await request(app.getHttpServer()).get('/api/pessoas').expect(200);
    expect(pessoasRes.body.some((p: any) => p.usuarioId === createdUserId)).toBe(true);

    const commentRes = await request(app.getHttpServer())
      .post(`/api/timeline/${createdPostId}/comentarios`)
      .send({ usuarioId: createdUserId, conteudo: 'Excelente corrida!' })
      .expect(201);
    expect(commentRes.body.postagemId).toBe(createdPostId);
    expect(commentRes.body.pessoaId).toBeTruthy();
    expect(commentRes.body.autor).toBe('Teste E2E');

    const commentsList = await request(app.getHttpServer())
      .get(`/api/timeline/${createdPostId}/comentarios`)
      .expect(200);
    expect(commentsList.body.length).toBe(1);

    const allComments = await request(app.getHttpServer()).get('/api/comentarios').expect(200);
    expect(allComments.body.some((c: any) => c.id === commentRes.body.id)).toBe(true);

    await request(app.getHttpServer())
      .delete(`/api/timeline/${createdPostId}/comentarios/${commentRes.body.id}`)
      .expect(204);

    // 4.2 Controle e registro de curtidas (toggle curtir -> listar -> descurtir)
    const likeRes = await request(app.getHttpServer())
      .post(`/api/timeline/${createdPostId}/curtidas`)
      .send({ usuarioId: createdUserId })
      .expect(200);
    expect(likeRes.body.curtido).toBe(true);
    expect(likeRes.body.totalCurtidas).toBe(1);
    expect(likeRes.body.curtida.pessoaId).toBeTruthy();

    const likesList = await request(app.getHttpServer())
      .get(`/api/timeline/${createdPostId}/curtidas`)
      .expect(200);
    expect(likesList.body.length).toBe(1);

    const unlikeRes = await request(app.getHttpServer())
      .post(`/api/timeline/${createdPostId}/curtidas`)
      .send({ usuarioId: createdUserId })
      .expect(200);
    expect(unlikeRes.body.curtido).toBe(false);
    expect(unlikeRes.body.totalCurtidas).toBe(0);

    // 5. Treinos CRUD
    const treinoRes = await request(app.getHttpServer())
      .post('/api/treinos')
      .send({ titulo: 'Futebol', descricao: 'Partida 60 minutos', usuarioId: createdUserId })
      .expect(201);
    const treinoId = treinoRes.body.id;
    expect(treinoRes.body.titulo).toBe('Futebol');

    const listRes = await request(app.getHttpServer())
      .get(`/api/treinos?usuarioId=${createdUserId}`)
      .expect(200);
    expect(listRes.body.length).toBe(1);

    const updRes = await request(app.getHttpServer())
      .put(`/api/treinos/${treinoId}`)
      .send({ descricao: 'Partida 90 minutos atualizada' })
      .expect(200);
    expect(updRes.body.descricao).toBe('Partida 90 minutos atualizada');

    await request(app.getHttpServer()).delete(`/api/treinos/${treinoId}`).expect(204);

    const afterDel = await request(app.getHttpServer())
      .get(`/api/treinos?usuarioId=${createdUserId}`)
      .expect(200);
    expect(afterDel.body.length).toBe(0);
  });
});
