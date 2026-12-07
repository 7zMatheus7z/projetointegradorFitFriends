import { ConflictException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity.js';
import { Pessoa } from './pessoa.entity.js';
import { CriaPessoaDTO } from './dto/criaPessoa.dto.js';

@Injectable()
export class PessoasService implements OnModuleInit {
  constructor(
    @InjectRepository(Pessoa)
    private readonly pessoaRepository: Repository<Pessoa>,
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.sincronizarUsuariosExistentes();
  }

  async sincronizarUsuariosExistentes(): Promise<void> {
    const usuarios = await this.usuarioRepository.find();
    for (const usuario of usuarios) {
      await this.sincronizarComUsuario(usuario);
    }
  }

  async sincronizarComUsuario(usuario: Usuario): Promise<Pessoa> {
    const emailNormalizado = String(usuario.email).trim().toLowerCase();
    let pessoa = await this.pessoaRepository.findOne({
      where: [{ usuarioId: usuario.id }, { email: emailNormalizado }],
    });

    if (!pessoa) {
      pessoa = this.pessoaRepository.create({
        usuarioId: usuario.id,
        nome: usuario.nome.trim(),
        idade: usuario.idade ?? null,
        cidade: usuario.cidade?.trim() || null,
        email: emailNormalizado,
        telefone: usuario.telefone?.trim() || null,
        endereco: usuario.endereco?.trim() || null,
      });
    } else {
      pessoa.usuarioId = usuario.id;
      pessoa.nome = usuario.nome.trim();
      pessoa.idade = usuario.idade ?? null;
      pessoa.cidade = usuario.cidade?.trim() || null;
      pessoa.email = emailNormalizado;
      pessoa.telefone = usuario.telefone?.trim() || null;
      pessoa.endereco = usuario.endereco?.trim() || null;
    }

    return await this.pessoaRepository.save(pessoa);
  }

  async listar(): Promise<Pessoa[]> {
    return await this.pessoaRepository.find({
      order: { dataCriacao: 'DESC' },
    });
  }

  async buscarPorId(id: string): Promise<Pessoa> {
    const pessoa = await this.pessoaRepository.findOne({ where: { id } });
    if (!pessoa) {
      throw new NotFoundException(`Pessoa com ID ${id} não encontrada`);
    }
    return pessoa;
  }

  async criar(dto: CriaPessoaDTO): Promise<Pessoa> {
    const emailNormalizado = String(dto.email).trim().toLowerCase();
    const existente = await this.pessoaRepository.findOne({
      where: { email: emailNormalizado },
    });

    if (existente) {
      throw new ConflictException('Já existe uma pessoa cadastrada com este e-mail');
    }

    const pessoa = this.pessoaRepository.create({
      usuarioId: null,
      nome: dto.nome.trim(),
      email: emailNormalizado,
      idade: dto.idade ?? null,
      cidade: dto.cidade?.trim() || null,
      telefone: dto.telefone?.trim() || null,
      endereco: dto.endereco?.trim() || null,
    });

    return await this.pessoaRepository.save(pessoa);
  }
}
