import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioModule } from '../usuarios/usuario.module.js';
import { PessoasModule } from '../pessoas/pessoas.module.js';
import {
  ComentariosController,
  CurtidasController,
  TimelineController,
} from './timeline.controller.js';
import { TimelineService } from './timeline.service.js';
import { Postagem } from './entities/postagem.entity.js';
import { Comentario } from './entities/comentario.entity.js';
import { Curtida } from './entities/curtida.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Postagem, Comentario, Curtida]), UsuarioModule, PessoasModule],
  controllers: [TimelineController, ComentariosController, CurtidasController],
  providers: [TimelineService],
})
export class TimelineModule {}
