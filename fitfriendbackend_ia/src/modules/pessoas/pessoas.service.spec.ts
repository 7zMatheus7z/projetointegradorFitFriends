import { ConflictException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { vi } from 'vitest';
import { PessoasService } from './pessoas.service.js';
import { Pessoa } from './pessoa.entity.js';
import { Usuario } from '../usuarios/usuario.entity.js';

describe('PessoasService (Unit)', () => {
  let service: PessoasService;
  let pessoaRepo: {
    find: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
  };
  let usuarioRepo: {
    find: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    pessoaRepo = {
      find: vi.fn(),
      findOne: vi.fn(),
      create: vi.fn((data) => data),
      save: vi.fn(),
    };
    usuarioRepo = {
      find: vi.fn().mockResolvedValue([]),
    };

    service = new PessoasService(
      pessoaRepo as unknown as Repository<Pessoa>,
      usuarioRepo as unknown as Repository<Usuario>,
    );
  });

  it('cria uma pessoa com e-mail normalizado', async () => {
    pessoaRepo.findOne.mockResolvedValue(null);
    pessoaRepo.save.mockImplementation(async (p) => ({ id: 'uuid-p1', ...p }));

    const result = await service.criar({
      nome: '  Ana Clara  ',
      email: '  ANA@Email.com  ',
      cidade: 'Bauru',
      idade: 24,
    });

    expect(result.id).toBe('uuid-p1');
    expect(result.nome).toBe('Ana Clara');
    expect(result.email).toBe('ana@email.com');
  });

  it('lança ConflictException ao tentar cadastrar pessoa com e-mail duplicado', async () => {
    pessoaRepo.findOne.mockResolvedValue({ id: 'uuid-p1', email: 'ana@email.com' });

    await expect(
      service.criar({ nome: 'Outra', email: 'ana@email.com' }),
    ).rejects.toThrow(ConflictException);
  });

  it('sincroniza usuário existente criando registro correspondente em pessoas', async () => {
    const usuario = new Usuario('uuid-u1', 'Carlos', 30, 'Campinas', 'carlos@email.com', '1999999', 'hash', 'Rua 1');
    pessoaRepo.findOne.mockResolvedValue(null);
    pessoaRepo.save.mockImplementation(async (p) => ({ id: 'uuid-p2', ...p }));

    const pessoa = await service.sincronizarComUsuario(usuario);

    expect(pessoa.id).toBe('uuid-p2');
    expect(pessoa.usuarioId).toBe('uuid-u1');
    expect(pessoa.email).toBe('carlos@email.com');
  });

  it('lança NotFoundException ao buscar pessoa inexistente', async () => {
    pessoaRepo.findOne.mockResolvedValue(null);

    await expect(service.buscarPorId('uuid-404')).rejects.toThrow(NotFoundException);
  });
});
