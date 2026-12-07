import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Treino } from './treino.entity.js';
import { CreateTreinoDto } from './dto/createTreino.dto.js';
import { AlterTreinoDto } from './dto/alterTreinodto.js';
import { Usuario } from '../usuarios/usuario.entity.js';

@Injectable()
export class TreinoService {
  constructor(
    @InjectRepository(Treino)
    private readonly treinoRepository: Repository<Treino>,
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  private sanitizarTreino(treino: Treino): Treino {
    if (treino.usuario && 'senha' in treino.usuario) {
      const { senha: _senha, ...usuarioSemSenha } = treino.usuario;
      return { ...treino, usuario: usuarioSemSenha as Usuario };
    }
    return treino;
  }

  async criar(createTreinoDto: CreateTreinoDto): Promise<Treino> {
    const usuario = await this.usuarioRepository.findOne({
      where: { id: createTreinoDto.usuarioId },
    });

    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const novoTreino = this.treinoRepository.create({
      titulo: createTreinoDto.titulo.trim(),
      descricao: createTreinoDto.descricao.trim(),
      usuario,
    });

    const salvo = await this.treinoRepository.save(novoTreino);
    return this.sanitizarTreino(salvo);
  }

  async listarTodos(usuarioId?: string): Promise<Treino[]> {
    const treinos = await this.treinoRepository.find({
      where: usuarioId ? { usuario: { id: usuarioId } } : undefined,
      relations: { usuario: true },
      order: { dataCriacao: 'DESC' },
    });

    return treinos.map((treino) => this.sanitizarTreino(treino));
  }

  async buscarPorId(id: string): Promise<Treino> {
    const treino = await this.treinoRepository.findOne({
      where: { id },
      relations: { usuario: true },
    });

    if (!treino) {
      throw new NotFoundException(`Treino com ID ${id} não encontrado`);
    }

    return this.sanitizarTreino(treino);
  }

  async atualizar(id: string, alterTreinoDto: AlterTreinoDto): Promise<Treino> {
    const treino = await this.treinoRepository.findOne({
      where: { id },
      relations: { usuario: true },
    });

    if (!treino) {
      throw new NotFoundException(`Treino com ID ${id} não encontrado`);
    }

    if (alterTreinoDto.titulo !== undefined) {
      treino.titulo = alterTreinoDto.titulo.trim();
    }
    if (alterTreinoDto.descricao !== undefined) {
      treino.descricao = alterTreinoDto.descricao.trim();
    }

    const atualizado = await this.treinoRepository.save(treino);
    return this.sanitizarTreino(atualizado);
  }

  async remover(id: string): Promise<void> {
    const resultado = await this.treinoRepository.delete(id);
    if (resultado.affected === 0) {
      throw new NotFoundException(`Treino com ID ${id} não encontrado`);
    }
  }
}
