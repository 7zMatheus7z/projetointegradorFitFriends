import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UsuariosCadastrados } from './usuario.service.js';
import { CriaUsuarioDTO } from './dto/criaUsuario.dto.js';
import { alterUsuariodto } from './dto/alterUsuariodto.js';
import { Logindto } from './dto/logindto.js';

@ApiTags('usuarios')
@Controller('/usuarios')
export class UsuarioController {
  constructor(private readonly usuariosService: UsuariosCadastrados) {}

  @Post('/login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Autenticar um usuário' })
  @ApiResponse({
    status: 200,
    description: 'Resultado da tentativa de login.',
    schema: {
      example: {
        message: 'Login efetuado com sucesso',
        usuario: {
          id: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11',
          nome: 'Erica Ribeiro',
          email: 'erica.ribeiro@email.com',
          cidade: 'Bauru',
        },
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Dados de login inválidos.' })
  async loginUsuario(@Body() loginDto: Logindto) {
    const usuario = await this.usuariosService.validaLogin(loginDto.email, loginDto.senha);

    if (usuario) {
      return {
        message: 'Login efetuado com sucesso',
        usuario: {
          id: usuario.id,
          nome: usuario.nome,
          email: usuario.email,
          cidade: usuario.cidade,
        },
      };
    }

    return {
      message: 'E-mail ou senha inválidos',
      usuario: null,
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Cadastrar um novo usuário' })
  @ApiResponse({
    status: 201,
    description: 'Cadastro efetuado com sucesso.',
    schema: {
      example: {
        message: 'Cadastro efetuado com sucesso',
        id: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11',
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Dados de cadastro inválidos.' })
  @ApiResponse({ status: 409, description: 'Já existe um usuário cadastrado com este e-mail.' })
  async cadastroUsuario(@Body() dadosUsuario: CriaUsuarioDTO) {
    const id = await this.usuariosService.adicionaUsuario(dadosUsuario);

    return {
      message: 'Cadastro efetuado com sucesso',
      id,
    };
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Listar todos os usuários cadastrados' })
  @ApiResponse({ status: 200, description: 'Consulta efetuada com sucesso.' })
  async retornarUsuarios() {
    const listaUsuarios = await this.usuariosService.retornaUsuarios();

    return {
      message: 'Consulta efetuada',
      usuarios: listaUsuarios.map(({ senha: _senha, ...rest }) => rest),
    };
  }

  @Get('/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Buscar usuário por ID' })
  @ApiParam({ name: 'id', description: 'UUID do usuário' })
  @ApiResponse({ status: 200, description: 'Retorna o usuário encontrado ou null.' })
  async retornarUsuarioID(@Param('id') id: string) {
    const usuario = await this.usuariosService.retornaUsuarioID(id);

    if (usuario) {
      const { senha: _senha, ...usuarioSemSenha } = usuario;
      return {
        message: 'Usuário localizado',
        usuario: usuarioSemSenha,
      };
    }

    return {
      message: 'Usuário não localizado',
      usuario: null,
    };
  }

  @Put('/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Atualizar dados de um usuário por ID' })
  @ApiParam({ name: 'id', description: 'UUID do usuário' })
  @ApiResponse({ status: 200, description: 'Usuário atualizado ou não localizado.' })
  @ApiResponse({ status: 400, description: 'Dados de atualização inválidos.' })
  @ApiResponse({ status: 409, description: 'Já existe um usuário cadastrado com este e-mail.' })
  async atualizaUsuario(@Param('id') id: string, @Body() novosDados: alterUsuariodto) {
    const retorno = await this.usuariosService.atualizaUsuario(id, novosDados);

    if (retorno) {
      return {
        message: 'Usuário atualizado com sucesso',
        id: retorno,
      };
    }

    return {
      message: 'Usuário não localizado para atualização',
      id: null,
    };
  }
}
