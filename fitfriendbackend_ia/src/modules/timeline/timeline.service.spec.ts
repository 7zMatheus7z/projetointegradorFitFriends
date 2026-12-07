import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { vi } from 'vitest';
import { TimelineService } from './timeline.service.js';
import { Postagem } from './entities/postagem.entity.js';
import { Comentario } from './entities/comentario.entity.js';
import { Curtida } from './entities/curtida.entity.js';
import { UsuariosCadastrados } from '../usuarios/usuario.service.js';
import { PessoasService } from '../pessoas/pessoas.service.js';
import { Usuario } from '../usuarios/usuario.entity.js';

describe('TimelineService (Unit)', () => {
  let service: TimelineService;
  let postagemRepo: {
    find: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
  };
  let comentarioRepo: {
    find: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };
  let curtidaRepo: {
    find: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
    count: ReturnType<typeof vi.fn>;
  };
  let usuariosService: {
    retornaUsuarioID: ReturnType<typeof vi.fn>;
  };
  let pessoasService: {
    sincronizarComUsuario: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    postagemRepo = {
      find: vi.fn(),
      findOne: vi.fn(),
      create: vi.fn((data) => data),
      save: vi.fn(),
    };
    comentarioRepo = {
      find: vi.fn(),
      findOne: vi.fn(),
      create: vi.fn((data) => data),
      save: vi.fn(),
      delete: vi.fn(),
    };
    curtidaRepo = {
      find: vi.fn(),
      findOne: vi.fn(),
      create: vi.fn((data) => data),
      save: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    };
    usuariosService = {
      retornaUsuarioID: vi.fn(),
    };
    pessoasService = {
      sincronizarComUsuario: vi.fn(),
    };

    service = new TimelineService(
      postagemRepo as unknown as Repository<Postagem>,
      usuariosService as unknown as UsuariosCadastrados,
      comentarioRepo as unknown as Repository<Comentario>,
      pessoasService as unknown as PessoasService,
      curtidaRepo as unknown as Repository<Curtida>,
    );
  });

  it('lista postagens em ordem decrescente com listaComentarios e listaCurtidas', async () => {
    const posts = [
      { id: 2, curtidas: 0, listaComentarios: [{ id: 2 }, { id: 1 }], listaCurtidas: [{ id: 9 }] },
      { id: 1, curtidas: 0, listaComentarios: [], listaCurtidas: [] },
    ] as unknown as Postagem[];
    postagemRepo.find.mockResolvedValue(posts);

    const result = await service.listar();

    expect(result[0].listaComentarios?.map((c) => c.id)).toEqual([1, 2]);
    expect(result[0].curtidas).toBe(1);
    expect(postagemRepo.find).toHaveBeenCalledWith({
      relations: { listaComentarios: true, listaCurtidas: true },
      order: { data: 'DESC', id: 'DESC' },
    });
  });

  it('cria postagem associada ao usuário com valores iniciais corretos', async () => {
    const usuario = new Usuario('uuid-u1', 'Erica Ribeiro', 25, 'Bauru', 'erica@email.com');
    usuariosService.retornaUsuarioID.mockResolvedValue(usuario);
    postagemRepo.save.mockImplementation(async (p) => ({ id: 1, ...p }));

    const post = await service.criar({
      usuarioId: 'uuid-u1',
      conteudo: '  Treino concluído!  ',
    });

    expect(post.id).toBe(1);
    expect(post.autor).toBe('Erica Ribeiro');
    expect(post.conteudo).toBe('Treino concluído!');
    expect(post.avatar).toBeNull();
    expect(post.curtidas).toBe(0);
    expect(post.comentarios).toBe(0);
    expect(post.listaComentarios).toEqual([]);
    expect(post.listaCurtidas).toEqual([]);
  });

  it('cria comentário vinculado à postagem, usuário e pessoa, incrementando contador', async () => {
    const postagem = { id: 10, comentarios: 0 } as Postagem;
    const usuario = new Usuario('uuid-u1', 'Erica Ribeiro', 25, 'Bauru', 'erica@email.com');
    postagemRepo.findOne.mockResolvedValue(postagem);
    usuariosService.retornaUsuarioID.mockResolvedValue(usuario);
    pessoasService.sincronizarComUsuario.mockResolvedValue({ id: 'uuid-p1' });
    comentarioRepo.save.mockImplementation(async (c) => ({ id: 5, ...c }));
    postagemRepo.save.mockImplementation(async (p) => p);

    const comentario = await service.criarComentario(10, {
      usuarioId: 'uuid-u1',
      conteudo: '  Excelente treino!  ',
    });

    expect(comentario.id).toBe(5);
    expect(comentario.postagemId).toBe(10);
    expect(comentario.pessoaId).toBe('uuid-p1');
    expect(comentario.autor).toBe('Erica Ribeiro');
    expect(comentario.conteudo).toBe('Excelente treino!');
    expect(postagem.comentarios).toBe(1);
  });

  it('remove comentário e decrementa contador da postagem', async () => {
    const postagem = { id: 10, comentarios: 2 } as Postagem;
    comentarioRepo.findOne.mockResolvedValue({ id: 5, postagemId: 10 });
    comentarioRepo.delete.mockResolvedValue({ affected: 1 });
    postagemRepo.findOne.mockResolvedValue(postagem);
    postagemRepo.save.mockImplementation(async (p) => p);

    await service.removerComentario(10, 5);

    expect(comentarioRepo.delete).toHaveBeenCalledWith(5);
    expect(postagem.comentarios).toBe(1);
  });

  it('registra curtida na tabela curtidas e descurte ao alternar novamente', async () => {
    const postagem = { id: 10, curtidas: 0 } as Postagem;
    const usuario = new Usuario('uuid-u1', 'Erica Ribeiro', 25, 'Bauru', 'erica@email.com');
    postagemRepo.findOne.mockResolvedValue(postagem);
    usuariosService.retornaUsuarioID.mockResolvedValue(usuario);
    pessoasService.sincronizarComUsuario.mockResolvedValue({ id: 'uuid-p1' });
    postagemRepo.save.mockImplementation(async (p) => p);

    // Primeira chamada: curtir
    curtidaRepo.findOne.mockResolvedValueOnce(null);
    curtidaRepo.save.mockImplementationOnce(async (c) => ({ id: 7, ...c }));
    curtidaRepo.count.mockResolvedValueOnce(1);

    const curtirRes = await service.alternarCurtida(10, { usuarioId: 'uuid-u1' });
    expect(curtirRes.curtido).toBe(true);
    expect(curtirRes.totalCurtidas).toBe(1);
    expect(curtirRes.curtida?.pessoaId).toBe('uuid-p1');
    expect(postagem.curtidas).toBe(1);

    // Segunda chamada: descurtir
    curtidaRepo.findOne.mockResolvedValueOnce({ id: 7, postagemId: 10, usuarioId: 'uuid-u1' });
    curtidaRepo.delete.mockResolvedValueOnce({ affected: 1 });
    curtidaRepo.count.mockResolvedValueOnce(0);

    const descurtirRes = await service.alternarCurtida(10, { usuarioId: 'uuid-u1' });
    expect(descurtirRes.curtido).toBe(false);
    expect(descurtirRes.totalCurtidas).toBe(0);
    expect(postagem.curtidas).toBe(0);
  });

  it('lança NotFoundException quando postagem ou usuário não existem', async () => {
    usuariosService.retornaUsuarioID.mockResolvedValue(null);
    postagemRepo.findOne.mockResolvedValue(null);

    await expect(service.criar({ usuarioId: 'inexistente', conteudo: 'Teste' })).rejects.toThrow(
      NotFoundException,
    );
    await expect(
      service.criarComentario(999, { usuarioId: 'uuid-u1', conteudo: 'Oi' }),
    ).rejects.toThrow(NotFoundException);
    await expect(service.alternarCurtida(999, { usuarioId: 'uuid-u1' })).rejects.toThrow(
      NotFoundException,
    );
  });
});
