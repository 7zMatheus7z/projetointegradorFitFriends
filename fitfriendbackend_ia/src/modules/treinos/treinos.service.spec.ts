import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { vi } from 'vitest';
import { TreinoService } from './treinos.service.js';
import { Treino } from './treino.entity.js';
import { Usuario } from '../usuarios/usuario.entity.js';

describe('TreinoService (Unit)', () => {
  let service: TreinoService;
  let treinoRepo: {
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    find: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };
  let usuarioRepo: {
    findOne: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    treinoRepo = {
      create: vi.fn((data) => data),
      save: vi.fn(),
      find: vi.fn(),
      findOne: vi.fn(),
      delete: vi.fn(),
    };
    usuarioRepo = {
      findOne: vi.fn(),
    };

    service = new TreinoService(
      treinoRepo as unknown as Repository<Treino>,
      usuarioRepo as unknown as Repository<Usuario>,
    );
  });

  it('cria treino e remove senha do objeto usuario retornado', async () => {
    const usuario = new Usuario('uuid-u1', 'Maria', 27, 'Bauru', 'maria@email.com', '1499999', 'hash-secreto');
    usuarioRepo.findOne.mockResolvedValue(usuario);
    treinoRepo.save.mockResolvedValue({
      id: 'uuid-t1',
      titulo: 'Corrida',
      descricao: 'Corrida 5km',
      dataCriacao: new Date(),
      usuario,
    });

    const result = await service.criar({
      titulo: ' Corrida ',
      descricao: ' Corrida 5km ',
      usuarioId: 'uuid-u1',
    });

    expect(result.id).toBe('uuid-t1');
    expect(result.titulo).toBe('Corrida');
    expect('senha' in result.usuario).toBe(false);
  });

  it('lança NotFoundException ao criar treino para usuário inexistente', async () => {
    usuarioRepo.findOne.mockResolvedValue(null);

    await expect(
      service.criar({
        titulo: 'Futebol',
        descricao: 'Partida amistosa',
        usuarioId: 'uuid-inexistente',
      }),
    ).rejects.toThrow(NotFoundException);
  });

  it('lança NotFoundException ao buscar ou remover treino inexistente', async () => {
    treinoRepo.findOne.mockResolvedValue(null);
    treinoRepo.delete.mockResolvedValue({ affected: 0 });

    await expect(service.buscarPorId('uuid-404')).rejects.toThrow(NotFoundException);
    await expect(service.remover('uuid-404')).rejects.toThrow(NotFoundException);
  });

  it('atualiza treino existente corretamente', async () => {
    const treinoExistente = {
      id: 'uuid-t1',
      titulo: 'Antigo',
      descricao: 'Descrição antiga',
      dataCriacao: new Date(),
      usuario: new Usuario('uuid-u1', 'Maria', 27, 'Bauru', 'maria@email.com', '1499999', 'hash'),
    };
    treinoRepo.findOne.mockResolvedValue(treinoExistente);
    treinoRepo.save.mockImplementation(async (t) => t);

    const updated = await service.atualizar('uuid-t1', {
      titulo: ' Novo Título ',
      descricao: ' Nova Descrição ',
    });

    expect(updated.titulo).toBe('Novo Título');
    expect(updated.descricao).toBe('Nova Descrição');
    expect('senha' in updated.usuario).toBe(false);
  });
});
