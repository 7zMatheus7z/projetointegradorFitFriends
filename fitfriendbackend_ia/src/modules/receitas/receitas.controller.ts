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
import { ReceitasService } from './receitas.service.js';
import { Receita } from './receita.entity.js';
import { CriaReceitaDTO } from './dto/criaReceita.dto.js';

@ApiTags('receitas')
@Controller('receitas')
export class ReceitasController {
  constructor(private readonly receitasService: ReceitasService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Listar receitas saudáveis cadastradas no banco de dados' })
  @ApiResponse({ status: 200, type: [Receita] })
  async listar(): Promise<Receita[]> {
    return await this.receitasService.listar();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Cadastrar uma nova receita saudável' })
  @ApiResponse({ status: 201, type: Receita })
  async criar(@Body() dto: CriaReceitaDTO): Promise<Receita> {
    return await this.receitasService.criar(dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remover uma receita por ID' })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 404 })
  async remover(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return await this.receitasService.remover(id);
  }
}
