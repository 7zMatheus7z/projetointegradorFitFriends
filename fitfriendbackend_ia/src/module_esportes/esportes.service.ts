import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Esporte } from './esporte.entity.js';
import { CriaEsporteDTO } from './dto/criaEsporte.dto.js';

function gerarSlug(texto: string): string {
  return texto
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

@Injectable()
export class EsportesService {
  constructor(
    @InjectRepository(Esporte)
    private readonly esporteRepository: Repository<Esporte>,
  ) {}

  async listar(): Promise<Esporte[]> {
    return await this.esporteRepository.find({
      order: { nome: 'ASC' },
    });
  }

  async criar(dto: CriaEsporteDTO): Promise<Esporte> {
    const nome = dto.nome.trim();
    const slug = gerarSlug(dto.slug?.trim() || nome);

    const existente = await this.esporteRepository.findOne({
      where: [{ nome }, { slug }],
    });

    if (existente) {
      throw new ConflictException('Já existe um esporte cadastrado com este nome ou slug');
    }

    const esporte = this.esporteRepository.create({
      nome,
      slug,
      imagem: dto.imagem?.trim() || null,
    });

    return await this.esporteRepository.save(esporte);
  }

  async remover(id: number): Promise<void> {
    const resultado = await this.esporteRepository.delete(id);
    if (resultado.affected === 0) {
      throw new NotFoundException(`Esporte com ID ${id} não encontrado`);
    }
  }
}
