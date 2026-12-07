import { Injectable, NotFoundException, Optional } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsuariosCadastrados } from '../usuarios/usuario.service.js';
import { PessoasService } from '../pessoas/pessoas.service.js';
import { Postagem } from './entities/postagem.entity.js';
import { Comentario } from './entities/comentario.entity.js';
import { Curtida } from './entities/curtida.entity.js';
import { CriaPostagemDTO } from './dto/criaPostagem.dto.js';
import { CriaComentarioDTO } from './dto/criaComentario.dto.js';
import { CurtirPostagemDTO } from './dto/curtirPostagem.dto.js';

@Injectable()
export class TimelineService {
  constructor(
    @InjectRepository(Postagem)
    private readonly postagemRepository: Repository<Postagem>,
    private readonly usuariosService: UsuariosCadastrados,
    @Optional()
    @InjectRepository(Comentario)
    private readonly comentarioRepository?: Repository<Comentario>,
    @Optional()
    private readonly pessoasService?: PessoasService,
    @Optional()
    @InjectRepository(Curtida)
    private readonly curtidaRepository?: Repository<Curtida>,
  ) {}

  async listar(): Promise<Postagem[]> {
    const postagens = await this.postagemRepository.find({
      relations: { listaComentarios: true, listaCurtidas: true },
      order: { data: 'DESC', id: 'DESC' },
    });

    return postagens.map((postagem) => {
      if (Array.isArray(postagem.listaComentarios)) {
        postagem.listaComentarios.sort((a, b) => a.id - b.id);
      }
      if (Array.isArray(postagem.listaCurtidas)) {
        postagem.curtidas = postagem.listaCurtidas.length;
      }
      return postagem;
    });
  }

  async criar(dto: CriaPostagemDTO): Promise<Postagem> {
    const usuario = await this.usuariosService.retornaUsuarioID(dto.usuarioId);

    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const postagem = this.postagemRepository.create({
      usuarioId: usuario.id,
      autor: usuario.nome,
      avatar: dto.avatar?.trim() || null,
      conteudo: dto.conteudo.trim(),
      curtidas: 0,
      comentarios: 0,
      data: new Date().toISOString(),
    });

    const salva = await this.postagemRepository.save(postagem);
    salva.listaComentarios = [];
    salva.listaCurtidas = [];
    return salva;
  }

  async listarTodosComentarios(): Promise<Comentario[]> {
    if (!this.comentarioRepository) {
      return [];
    }
    return await this.comentarioRepository.find({
      order: { data: 'DESC', id: 'DESC' },
    });
  }

  async listarComentarios(postagemId: number): Promise<Comentario[]> {
    const postagem = await this.postagemRepository.findOne({ where: { id: postagemId } });
    if (!postagem) {
      throw new NotFoundException(`Postagem com ID ${postagemId} não encontrada`);
    }
    if (!this.comentarioRepository) {
      return [];
    }
    return await this.comentarioRepository.find({
      where: { postagemId },
      order: { id: 'ASC' },
    });
  }

  async criarComentario(postagemId: number, dto: CriaComentarioDTO): Promise<Comentario> {
    const postagem = await this.postagemRepository.findOne({ where: { id: postagemId } });
    if (!postagem) {
      throw new NotFoundException(`Postagem com ID ${postagemId} não encontrada`);
    }

    const usuario = await this.usuariosService.retornaUsuarioID(dto.usuarioId);
    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado');
    }

    if (!this.comentarioRepository) {
      throw new Error('Repositório de comentários não inicializado');
    }

    const pessoa = this.pessoasService
      ? await this.pessoasService.sincronizarComUsuario(usuario)
      : null;

    const comentario = this.comentarioRepository.create({
      postagemId: postagem.id,
      usuarioId: usuario.id,
      pessoaId: pessoa?.id ?? null,
      autor: usuario.nome,
      conteudo: dto.conteudo.trim(),
      data: new Date().toISOString(),
    });

    const salvo = await this.comentarioRepository.save(comentario);
    postagem.comentarios = (postagem.comentarios ?? 0) + 1;
    await this.postagemRepository.save(postagem);

    return salvo;
  }

  async removerComentario(postagemId: number, comentarioId: number): Promise<void> {
    if (!this.comentarioRepository) {
      throw new NotFoundException(`Comentário com ID ${comentarioId} não encontrado`);
    }

    const comentario = await this.comentarioRepository.findOne({
      where: { id: comentarioId, postagemId },
    });

    if (!comentario) {
      throw new NotFoundException(`Comentário com ID ${comentarioId} não encontrado nesta postagem`);
    }

    await this.comentarioRepository.delete(comentario.id);

    const postagem = await this.postagemRepository.findOne({ where: { id: postagemId } });
    if (postagem) {
      postagem.comentarios = Math.max(0, (postagem.comentarios ?? 0) - 1);
      await this.postagemRepository.save(postagem);
    }
  }

  async listarTodasCurtidas(): Promise<Curtida[]> {
    if (!this.curtidaRepository) {
      return [];
    }
    return await this.curtidaRepository.find({
      order: { data: 'DESC', id: 'DESC' },
    });
  }

  async listarCurtidas(postagemId: number): Promise<Curtida[]> {
    const postagem = await this.postagemRepository.findOne({ where: { id: postagemId } });
    if (!postagem) {
      throw new NotFoundException(`Postagem com ID ${postagemId} não encontrada`);
    }
    if (!this.curtidaRepository) {
      return [];
    }
    return await this.curtidaRepository.find({
      where: { postagemId },
      order: { id: 'ASC' },
    });
  }

  async alternarCurtida(
    postagemId: number,
    dto: CurtirPostagemDTO,
  ): Promise<{
    postagemId: number;
    usuarioId: string;
    curtido: boolean;
    totalCurtidas: number;
    curtida?: Curtida;
  }> {
    const postagem = await this.postagemRepository.findOne({ where: { id: postagemId } });
    if (!postagem) {
      throw new NotFoundException(`Postagem com ID ${postagemId} não encontrada`);
    }

    const usuario = await this.usuariosService.retornaUsuarioID(dto.usuarioId);
    if (!usuario) {
      throw new NotFoundException('Usuário não encontrado');
    }

    if (!this.curtidaRepository) {
      throw new Error('Repositório de curtidas não inicializado');
    }

    const existente = await this.curtidaRepository.findOne({
      where: { postagemId: postagem.id, usuarioId: usuario.id },
    });

    let curtido: boolean;
    let curtidaSalva: Curtida | undefined;

    if (existente) {
      await this.curtidaRepository.delete(existente.id);
      curtido = false;
    } else {
      const pessoa = this.pessoasService
        ? await this.pessoasService.sincronizarComUsuario(usuario)
        : null;

      const novaCurtida = this.curtidaRepository.create({
        postagemId: postagem.id,
        usuarioId: usuario.id,
        pessoaId: pessoa?.id ?? null,
        data: new Date().toISOString(),
      });

      curtidaSalva = await this.curtidaRepository.save(novaCurtida);
      curtido = true;
    }

    const totalCurtidas = await this.curtidaRepository.count({
      where: { postagemId: postagem.id },
    });

    postagem.curtidas = totalCurtidas;
    await this.postagemRepository.save(postagem);

    return {
      postagemId: postagem.id,
      usuarioId: usuario.id,
      curtido,
      totalCurtidas,
      ...(curtidaSalva ? { curtida: curtidaSalva } : {}),
    };
  }
}
