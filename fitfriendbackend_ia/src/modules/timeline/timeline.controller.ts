import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { TimelineService } from './timeline.service.js';
import { CriaPostagemDTO } from './dto/criaPostagem.dto.js';
import { CriaComentarioDTO } from './dto/criaComentario.dto.js';
import { CurtirPostagemDTO } from './dto/curtirPostagem.dto.js';
import { Postagem } from './entities/postagem.entity.js';
import { Comentario } from './entities/comentario.entity.js';
import { Curtida } from './entities/curtida.entity.js';

@ApiTags('timeline')
@Controller('timeline')
export class TimelineController {
  constructor(private readonly timelineService: TimelineService) {}

  @Get()
  @ApiOperation({ summary: 'Lista todas as postagens do feed com comentários e curtidas' })
  @ApiResponse({
    status: 200,
    description: 'Retorna a lista de postagens com sucesso.',
    type: [Postagem],
  })
  obterPostagens() {
    return this.timelineService.listar();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Cria uma nova postagem na timeline' })
  @ApiResponse({
    status: 201,
    description: 'Postagem criada com sucesso.',
    type: Postagem,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado.' })
  criarPostagem(@Body() dados: CriaPostagemDTO) {
    return this.timelineService.criar(dados);
  }

  @Get(':postId/comentarios')
  @ApiOperation({ summary: 'Lista todos os comentários de uma postagem' })
  @ApiParam({ name: 'postId', description: 'ID numérico da postagem' })
  @ApiResponse({
    status: 200,
    description: 'Lista de comentários retornada com sucesso.',
    type: [Comentario],
  })
  @ApiResponse({ status: 404, description: 'Postagem não encontrada.' })
  obterComentarios(@Param('postId', ParseIntPipe) postId: number) {
    return this.timelineService.listarComentarios(postId);
  }

  @Post(':postId/comentarios')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Adiciona um comentário a uma postagem' })
  @ApiParam({ name: 'postId', description: 'ID numérico da postagem' })
  @ApiResponse({
    status: 201,
    description: 'Comentário criado com sucesso.',
    type: Comentario,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 404, description: 'Postagem ou usuário não encontrado.' })
  criarComentario(
    @Param('postId', ParseIntPipe) postId: number,
    @Body() dados: CriaComentarioDTO,
  ) {
    return this.timelineService.criarComentario(postId, dados);
  }

  @Delete(':postId/comentarios/:comentarioId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove um comentário de uma postagem' })
  @ApiParam({ name: 'postId', description: 'ID numérico da postagem' })
  @ApiParam({ name: 'comentarioId', description: 'ID numérico do comentário' })
  @ApiResponse({ status: 204, description: 'Comentário removido com sucesso.' })
  @ApiResponse({ status: 404, description: 'Comentário não encontrado.' })
  removerComentario(
    @Param('postId', ParseIntPipe) postId: number,
    @Param('comentarioId', ParseIntPipe) comentarioId: number,
  ) {
    return this.timelineService.removerComentario(postId, comentarioId);
  }

  @Get(':postId/curtidas')
  @ApiOperation({ summary: 'Lista todas as curtidas de uma postagem' })
  @ApiParam({ name: 'postId', description: 'ID numérico da postagem' })
  @ApiResponse({
    status: 200,
    description: 'Lista de curtidas retornada com sucesso.',
    type: [Curtida],
  })
  @ApiResponse({ status: 404, description: 'Postagem não encontrada.' })
  obterCurtidas(@Param('postId', ParseIntPipe) postId: number) {
    return this.timelineService.listarCurtidas(postId);
  }

  @Post(':postId/curtidas')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Alterna (curtir/descurtir) a curtida de um usuário na postagem' })
  @ApiParam({ name: 'postId', description: 'ID numérico da postagem' })
  @ApiResponse({
    status: 200,
    description: 'Estado da curtida atualizado com sucesso.',
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 404, description: 'Postagem ou usuário não encontrado.' })
  alternarCurtida(
    @Param('postId', ParseIntPipe) postId: number,
    @Body() dados: CurtirPostagemDTO,
  ) {
    return this.timelineService.alternarCurtida(postId, dados);
  }
}

@ApiTags('comentarios')
@Controller('comentarios')
export class ComentariosController {
  constructor(private readonly timelineService: TimelineService) {}

  @Get()
  @ApiOperation({ summary: 'Lista todos os comentários registrados na tabela comentarios' })
  @ApiResponse({
    status: 200,
    description: 'Lista geral de comentários retornada com sucesso.',
    type: [Comentario],
  })
  listarTodos() {
    return this.timelineService.listarTodosComentarios();
  }
}

@ApiTags('curtidas')
@Controller('curtidas')
export class CurtidasController {
  constructor(private readonly timelineService: TimelineService) {}

  @Get()
  @ApiOperation({ summary: 'Lista todas as curtidas registradas na tabela curtidas' })
  @ApiResponse({
    status: 200,
    description: 'Lista geral de curtidas retornada com sucesso.',
    type: [Curtida],
  })
  listarTodas() {
    return this.timelineService.listarTodasCurtidas();
  }
}
