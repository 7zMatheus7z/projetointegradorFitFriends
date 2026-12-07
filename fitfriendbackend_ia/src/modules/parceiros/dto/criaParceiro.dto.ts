import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CriaParceiroDTO {
  @IsString()
  @IsNotEmpty({ message: 'O nome do parceiro é obrigatório' })
  @MaxLength(255)
  @ApiProperty({ example: 'Arena Bauru' })
  nome: string;

  @IsString()
  @IsNotEmpty({ message: 'O esporte do parceiro é obrigatório' })
  @MaxLength(100)
  @ApiProperty({ example: 'Futevôlei' })
  esporte: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  @ApiPropertyOptional({ example: 'Bauru' })
  cidade?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'Quadras disponíveis para reserva.' })
  descricao?: string;
}
