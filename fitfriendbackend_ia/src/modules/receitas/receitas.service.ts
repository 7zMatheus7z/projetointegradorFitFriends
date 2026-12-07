import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Receita } from './receita.entity.js';
import { CriaReceitaDTO } from './dto/criaReceita.dto.js';

@Injectable()
export class ReceitasService {
  constructor(
    @InjectRepository(Receita)
    private readonly receitaRepository: Repository<Receita>,
  ) {}

  async listar(): Promise<Receita[]> {
    return await this.receitaRepository.find({
      order: { dataCriacao: 'DESC' },
    });
  }

  async criar(dto: CriaReceitaDTO): Promise<Receita> {
    const receita = this.receitaRepository.create({
      nome: dto.nome.trim(),
      categoria: dto.categoria.trim(),
      tempo: dto.tempo.trim(),
      imagem: dto.imagem?.trim() || null,
      ingredientes: dto.ingredientes.map((item) => item.trim()).filter(Boolean),
      modoPreparo: dto.modoPreparo.map((item) => item.trim()).filter(Boolean),
    });

    return await this.receitaRepository.save(receita);
  }

  async remover(id: number): Promise<void> {
    const resultado = await this.receitaRepository.delete(id);
    if (resultado.affected === 0) {
      throw new NotFoundException(`Receita com ID ${id} não encontrada`);
    }
  }
}
