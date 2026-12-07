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
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { EsportesService } from './esportes.service.js';
import { Esporte } from './esporte.entity.js';
import { CriaEsporteDTO } from './dto/criaEsporte.dto.js';

@ApiTags('esportes')
@Controller('esportes')
export class EsportesController {
  constructor(private readonly esportesService: EsportesService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Listar esportes cadastrados no banco de dados' })
  @ApiResponse({ status: 200, type: [Esporte] })
  async listar(): Promise<Esporte[]> {
    return await this.esportesService.listar();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Cadastrar uma nova modalidade de esporte' })
  @ApiResponse({ status: 201, type: Esporte })
  @ApiResponse({ status: 409, description: 'Esporte já cadastrado.' })
  async criar(@Body() dto: CriaEsporteDTO): Promise<Esporte> {
    return await this.esportesService.criar(dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remover um esporte por ID' })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404 })
  async remover(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return await this.esportesService.remover(id);
  }
}
