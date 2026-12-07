import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Esporte } from './esporte.entity.js';
import { EsportesController } from './esportes.controller.js';
import { EsportesService } from './esportes.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Esporte])],
  controllers: [EsportesController],
  providers: [EsportesService],
  exports: [EsportesService],
})
export class EsportesModule {}
