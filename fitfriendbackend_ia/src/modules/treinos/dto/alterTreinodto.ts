import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class AlterTreinoDto {
  @IsString()
  @IsOptional()
  @IsNotEmpty({ message: 'O título do esporte/treino não pode ser vazio' })
  @ApiPropertyOptional({ example: 'Corrida', description: 'Novo título do esporte ou treino.' })
  titulo?: string;

  @IsString()
  @IsOptional()
  @IsNotEmpty({ message: 'A descrição sobre o esporte não pode ser vazia' })
  @MinLength(3, { message: 'A descrição deve ter no mínimo 3 caracteres' })
  @ApiPropertyOptional({ example: 'Corrida leve de 5km', description: 'Nova descrição do treino.' })
  descricao?: string;
}
