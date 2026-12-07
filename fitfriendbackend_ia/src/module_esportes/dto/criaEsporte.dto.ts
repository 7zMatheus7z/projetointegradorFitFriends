import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CriaEsporteDTO {
  @IsString()
  @IsNotEmpty({ message: 'O nome do esporte é obrigatório' })
  @MaxLength(100)
  @ApiProperty({ example: 'Corrida' })
  nome: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  @ApiPropertyOptional({ example: 'corrida' })
  slug?: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  @ApiPropertyOptional({ example: 'https://exemplo.com/corrida.jpg' })
  imagem?: string;
}
