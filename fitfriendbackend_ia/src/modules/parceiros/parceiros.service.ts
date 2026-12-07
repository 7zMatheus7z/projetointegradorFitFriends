import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Parceiro } from './parceiro.entity.js';
import { CriaParceiroDTO } from './dto/criaParceiro.dto.js';

@Injectable()
export class ParceirosService {
  constructor(
    @InjectRepository(Parceiro)
    private readonly parceiroRepository: Repository<Parceiro>,
  ) {}

  async listar(esporte?: string, busca?: string): Promise<Parceiro[]> {
    const qb = this.parceiroRepository.createQueryBuilder('parceiro');

    if (esporte && esporte.trim()) {
      qb.andWhere('LOWER(parceiro.esporte) = LOWER(:esporte)', {
        esporte: esporte.trim(),
      });
    }

    if (busca && busca.trim()) {
      const termo = `%${busca.trim().toLowerCase()}%`;
      qb.andWhere(
        '(LOWER(parceiro.nome) LIKE :termo OR LOWER(parceiro.esporte) LIKE :termo OR LOWER(COALESCE(parceiro.cidade, \'\')) LIKE :termo)',
        { termo },
      );
    }

    return await qb.orderBy('parceiro.dataCriacao', 'DESC').getMany();
  }

  async criar(dto: CriaParceiroDTO): Promise<Parceiro> {
    const parceiro = this.parceiroRepository.create({
      nome: dto.nome.trim(),
      esporte: dto.esporte.trim(),
      cidade: dto.cidade?.trim() || null,
      descricao: dto.descricao?.trim() || null,
    });

    return await this.parceiroRepository.save(parceiro);
  }

  async remover(id: string): Promise<void> {
    const resultado = await this.parceiroRepository.delete(id);
    if (resultado.affected === 0) {
      throw new NotFoundException(`Parceiro com ID ${id} não encontrado`);
    }
  }
}
