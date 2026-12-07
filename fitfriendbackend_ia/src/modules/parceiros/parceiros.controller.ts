import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ParceirosService } from './parceiros.service.js';
import { Parceiro } from './parceiro.entity.js';
import { CriaParceiroDTO } from './dto/criaParceiro.dto.js';

@ApiTags('parceiros')
@Controller('parceiros')
export class ParceirosController {
  constructor(private readonly parceirosService: ParceirosService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Listar parceiros cadastrados no banco de dados' })
  @ApiQuery({ name: 'esporte', required: false })
  @ApiQuery({ name: 'busca', required: false })
  @ApiResponse({ status: 200, type: [Parceiro] })
  async listar(
    @Query('esporte') esporte?: string,
    @Query('busca') busca?: string,
  ): Promise<Parceiro[]> {
    return await this.parceirosService.listar(esporte, busca);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Cadastrar um novo parceiro' })
  @ApiResponse({ status: 201, type: Parceiro })
  async criar(@Body() dto: CriaParceiroDTO): Promise<Parceiro> {
    return await this.parceirosService.criar(dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remover um parceiro por ID' })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404 })
  async remover(@Param('id') id: string): Promise<void> {
    return await this.parceirosService.remover(id);
  }
}
