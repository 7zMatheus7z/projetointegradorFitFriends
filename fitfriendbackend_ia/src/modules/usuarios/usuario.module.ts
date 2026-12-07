import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PessoasModule } from '../pessoas/pessoas.module.js';
import { UsuarioController } from './usuario.controller.js';
import { UsuariosCadastrados } from './usuario.service.js';
import { Usuario } from './usuario.entity.js';
import { emailValidainfo } from './validainfo/emailValidainfo.js';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario]), PessoasModule],
  controllers: [UsuarioController],
  providers: [UsuariosCadastrados, emailValidainfo],
  exports: [UsuariosCadastrados, TypeOrmModule],
})
export class UsuarioModule {}
