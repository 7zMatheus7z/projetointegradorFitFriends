import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TreinoController } from './treinos.controller.js';
import { TreinoService } from './treinos.service.js';
import { Treino } from './treino.entity.js';
import { Usuario } from '../usuarios/usuario.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Treino, Usuario])],
  controllers: [TreinoController],
  providers: [TreinoService],
  exports: [TreinoService],
})
export class TreinoModule {}
