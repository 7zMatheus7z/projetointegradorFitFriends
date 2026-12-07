import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator';

export class CriaPessoaDTO {
  @IsString({ message: 'O nome deve ser um texto' })
  @IsNotEmpty({ message: 'O nome não pode ser vazio' })
  @ApiProperty({ example: 'Erica Ribeiro', description: 'Nome completo da pessoa.' })
  nome: string;

  @IsEmail({}, { message: 'E-mail inválido' })
  @IsNotEmpty({ message: 'O e-mail não pode ser vazio' })
  @ApiProperty({ example: 'erica.ribeiro@email.com', description: 'E-mail único da pessoa.' })
  email: string;

  @IsInt({ message: 'A idade deve ser um número inteiro' })
  @Min(1, { message: 'A idade deve ser maior que zero' })
  @Max(120, { message: 'A idade deve ser no máximo 120' })
  @IsOptional()
  @ApiPropertyOptional({ example: 25, minimum: 1, maximum: 120 })
  idade?: number;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'Bauru' })
  cidade?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: '(14) 99999-9999' })
  telefone?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'Rua Exemplo, 123' })
  endereco?: string;
}
