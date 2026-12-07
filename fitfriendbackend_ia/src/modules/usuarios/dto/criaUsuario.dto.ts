import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';

export class CriaUsuarioDTO {
  @IsString({ message: 'O nome deve ser um texto' })
  @IsNotEmpty({ message: 'O nome não pode ser vazio' })
  @ApiProperty({ example: 'Erica Ribeiro', description: 'Nome completo do usuário.' })
  nome: string;

  @IsInt({ message: 'A idade deve ser um número inteiro' })
  @Min(1, { message: 'A idade deve ser maior que zero' })
  @Max(120, { message: 'A idade deve ser no máximo 120' })
  @ApiProperty({ example: 25, description: 'Idade do usuário.', minimum: 1, maximum: 120 })
  idade: number;

  @IsString()
  @IsNotEmpty({ message: "A cidade não pode ser vazia" })
  @ApiProperty({ example: 'Bauru', description: 'Cidade de residência.' })
  cidade: string;

  @IsEmail({}, { message: "E-mail inválido" })
  @IsNotEmpty({ message: "O e-mail não pode ser vazio" })
  @ApiProperty({ example: 'erica.ribeiro@email.com', description: 'E-mail para login.' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: "O telefone não pode ser vazio" })
  @ApiProperty({ example: '(14) 99999-9999', description: 'Número de telefone.' })
  telefone: string;

  @IsString()
  @MinLength(6, { message: "A senha deve ter pelo menos 6 caracteres" })
  @ApiProperty({ example: '123456', description: 'Senha de acesso.' })
  senha: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'Rua Exemplo, 123', description: 'Endereço opcional.' })
  endereco?: string;
}
