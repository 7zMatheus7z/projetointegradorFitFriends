import { ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { vi } from 'vitest';
import { UsuariosCadastrados } from './usuario.service.js';
import { Usuario } from './usuario.entity.js';

describe('UsuariosCadastrados (Unit)', () => {
  let service: UsuariosCadastrados;
  let repository: {
    findOne: ReturnType<typeof vi.fn>;
    find: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    repository = {
      findOne: vi.fn(),
      find: vi.fn(),
      save: vi.fn(),
      delete: vi.fn(),
    };
    service = new UsuariosCadastrados(repository as unknown as Repository<Usuario>);
  });

  it('cadastra usuário com e-mail normalizado e senha com hash bcrypt', async () => {
    repository.findOne.mockResolvedValue(null);
    repository.save.mockImplementation(async (usuario: Usuario) => {
      usuario.id = 'uuid-1';
      return usuario;
    });

    const id = await service.adicionaUsuario({
      nome: '  Erica Ribeiro  ',
      idade: 25,
      cidade: '  Bauru ',
      email: '  ERICA@Email.com  ',
      telefone: ' (14) 99999-9999 ',
      senha: 'Senha123',
      endereco: ' Rua A, 10 ',
    });

    expect(id).toBe('uuid-1');
    const saved = repository.save.mock.calls[0][0] as Usuario;
    expect(saved.nome).toBe('Erica Ribeiro');
    expect(saved.email).toBe('erica@email.com');
    expect(saved.senha).not.toBe('Senha123');
    expect(saved.login('Senha123')).toBe(true);
  });

  it('lança ConflictException ao tentar cadastrar e-mail duplicado', async () => {
    repository.findOne.mockResolvedValue(new Usuario('uuid-1', 'Erica', 25, 'Bauru', 'erica@email.com'));

    await expect(
      service.adicionaUsuario({
        nome: 'Outra',
        idade: 22,
        cidade: 'Bauru',
        email: 'erica@email.com',
        telefone: '14999999999',
        senha: 'Senha123',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('valida login corretamente com senha correta e incorreta', async () => {
    const user = new Usuario('uuid-1', 'Erica', 25, 'Bauru', 'erica@email.com');
    user.trocaSenha('Senha123');
    repository.findOne.mockResolvedValue(user);

    const ok = await service.validaLogin('ERICA@email.com', 'Senha123');
    const bad = await service.validaLogin('erica@email.com', 'errada');

    expect(ok?.id).toBe('uuid-1');
    expect(bad).toBeNull();
  });

  it('permite atualizar usuário reenviando o próprio e-mail', async () => {
    const user = new Usuario('uuid-1', 'Erica', 25, 'Bauru', 'erica@email.com');
    user.trocaSenha('Senha123');

    repository.findOne.mockResolvedValueOnce(user).mockResolvedValueOnce(user);
    repository.save.mockImplementation(async (u: Usuario) => u);

    const id = await service.atualizaUsuario('uuid-1', {
      nome: 'Erica Atualizada',
      email: 'erica@email.com',
    } as any);

    expect(id).toBe('uuid-1');
    expect(user.nome).toBe('Erica Atualizada');
  });

  it('lança ConflictException ao atualizar para e-mail já usado por outro usuário', async () => {
    const user1 = new Usuario('uuid-1', 'Erica', 25, 'Bauru', 'erica@email.com');
    const user2 = new Usuario('uuid-2', 'Carlos', 30, 'SP', 'carlos@email.com');

    repository.findOne.mockResolvedValueOnce(user1).mockResolvedValueOnce(user2);

    await expect(
      service.atualizaUsuario('uuid-1', {
        email: 'carlos@email.com',
      } as any),
    ).rejects.toThrow(ConflictException);
  });

  it('retorna null ao tentar atualizar usuário inexistente', async () => {
    repository.findOne.mockResolvedValue(null);

    const result = await service.atualizaUsuario('nao-existe', { nome: 'Teste' } as any);
    expect(result).toBeNull();
  });
});
