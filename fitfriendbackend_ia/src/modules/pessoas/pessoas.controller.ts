import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PessoasService } from './pessoas.service.js';
import { Pessoa } from './pessoa.entity.js';
import { CriaPessoaDTO } from './dto/criaPessoa.dto.js';

@ApiTags('pessoas')
@Controller('pessoas')
export class PessoasController {
  constructor(private readonly pessoasService: PessoasService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Listar todas as pessoas cadastradas' })
  @ApiResponse({ status: 200, description: 'Lista de pessoas retornada com sucesso.', type: [Pessoa] })
  async listar(): Promise<Pessoa[]> {
    return await this.pessoasService.listar();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Buscar pessoa por ID' })
  @ApiParam({ name: 'id', description: 'UUID da pessoa' })
  @ApiResponse({ status: 200, description: 'Pessoa encontrada.', type: Pessoa })
  @ApiResponse({ status: 404, description: 'Pessoa não encontrada.' })
  async buscarPorId(@Param('id') id: string): Promise<Pessoa> {
    return await this.pessoasService.buscarPorId(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Cadastrar uma nova pessoa' })
  @ApiResponse({ status: 201, description: 'Pessoa cadastrada com sucesso.', type: Pessoa })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  @ApiResponse({ status: 409, description: 'E-mail já cadastrado.' })
  async criar(@Body() dto: CriaPessoaDTO): Promise<Pessoa> {
    return await this.pessoasService.criar(dto);
  }
}
