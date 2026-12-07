import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from '../usuarios/usuario.entity.js';
import { Pessoa } from './pessoa.entity.js';
import { PessoasController } from './pessoas.controller.js';
import { PessoasService } from './pessoas.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Pessoa, Usuario])],
  controllers: [PessoasController],
  providers: [PessoasService],
  exports: [PessoasService, TypeOrmModule],
})
export class PessoasModule {}
