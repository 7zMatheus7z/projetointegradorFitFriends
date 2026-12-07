import { ConflictException, Injectable, Optional } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity.js';
import { PessoasService } from '../pessoas/pessoas.service.js';
import { alterUsuariodto } from './dto/alterUsuariodto.js';
import { CriaUsuarioDTO } from './dto/criaUsuario.dto.js';

@Injectable()
export class UsuariosCadastrados {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @Optional()
    private readonly pessoasService?: PessoasService,
  ) {}

  async adicionaUsuario(dadosUsuario: CriaUsuarioDTO): Promise<string> {
    const emailNormalizado = String(dadosUsuario.email).trim().toLowerCase();
    const jaExiste = await this.usuarioRepository.findOne({
      where: { email: emailNormalizado },
    });

    if (jaExiste) {
      throw new ConflictException('Já existe um usuário cadastrado com este e-mail');
    }

    const usuario = new Usuario(
      undefined,
      dadosUsuario.nome.trim(),
      dadosUsuario.idade,
      dadosUsuario.cidade.trim(),
      emailNormalizado,
      dadosUsuario.telefone.trim(),
      undefined,
      dadosUsuario.endereco?.trim(),
    );
    usuario.trocaSenha(dadosUsuario.senha);

    const salvo = await this.usuarioRepository.save(usuario);
    if (this.pessoasService) {
      await this.pessoasService.sincronizarComUsuario(salvo);
    }
    return salvo.id;
  }

  async retornaUsuarios(): Promise<Usuario[]> {
    return await this.usuarioRepository.find();
  }

  async retornaUsuarioID(id: string): Promise<Usuario | null> {
    const possivelUsuario = await this.usuarioRepository.findOne({
      where: { id },
    });
    return possivelUsuario ?? null;
  }

  async validaEmail(email: string): Promise<boolean> {
    const possivelUsuario = await this.buscaEmail(email);
    return possivelUsuario !== null;
  }

  async atualizaUsuario(id: string, dadosAtualizacao: alterUsuariodto): Promise<string | null> {
    const possivelUsuario = await this.retornaUsuarioID(id);
    if (!possivelUsuario) {
      return null;
    }

    if (dadosAtualizacao.email !== undefined) {
      const emailNormalizado = String(dadosAtualizacao.email).trim().toLowerCase();
      const usuarioComMesmoEmail = await this.buscaEmail(emailNormalizado);
      if (usuarioComMesmoEmail && usuarioComMesmoEmail.id !== possivelUsuario.id) {
        throw new ConflictException('Já existe um usuário cadastrado com este e-mail');
      }
    }

    Object.entries(dadosAtualizacao).forEach(([chave, valor]) => {
      if (chave === 'id' || valor === undefined) {
        return;
      }
      if (chave === 'senha') {
        possivelUsuario.trocaSenha(valor);
        return;
      }
      if (chave === 'email') {
        possivelUsuario.email = String(valor).trim().toLowerCase();
        return;
      }
      (possivelUsuario as any)[chave] = typeof valor === 'string' ? valor.trim() : valor;
    });

    const atualizado = await this.usuarioRepository.save(possivelUsuario);
    if (this.pessoasService) {
      await this.pessoasService.sincronizarComUsuario(atualizado);
    }
    return atualizado.id;
  }

  async apagaUsuario(id: string): Promise<Usuario | null> {
    const possivelUsuario = await this.retornaUsuarioID(id);
    if (!possivelUsuario) {
      return null;
    }

    await this.usuarioRepository.delete(id);
    return possivelUsuario;
  }

  async buscaEmail(email: string): Promise<Usuario | null> {
    const emailNormalizado = String(email).trim().toLowerCase();
    const possivelUsuario = await this.usuarioRepository.findOne({
      where: { email: emailNormalizado },
    });
    return possivelUsuario ?? null;
  }

  async validaLogin(email: string, senha: string): Promise<Usuario | null> {
    const possivelUsuario = await this.buscaEmail(email);
    if (!possivelUsuario) {
      return null;
    }
    if (possivelUsuario.login(senha)) {
      return possivelUsuario;
    }
    return null;
  }
}
