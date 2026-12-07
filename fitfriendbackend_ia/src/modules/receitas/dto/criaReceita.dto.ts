import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CriaReceitaDTO {
  @IsString()
  @IsNotEmpty({ message: 'O nome da receita é obrigatório' })
  @MaxLength(255)
  @ApiProperty({ example: 'Crepioca Recheada de Frango' })
  nome: string;

  @IsString()
  @IsNotEmpty({ message: 'A categoria é obrigatória' })
  @MaxLength(100)
  @ApiProperty({ example: 'Café da Manhã' })
  categoria: string;

  @IsString()
  @IsNotEmpty({ message: 'O tempo de preparo é obrigatório' })
  @MaxLength(50)
  @ApiProperty({ example: '10 min' })
  tempo: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  @ApiPropertyOptional({ example: 'https://exemplo.com/receita.jpg' })
  imagem?: string;

  @IsArray()
  @ArrayMinSize(1, { message: 'Informe pelo menos um ingrediente' })
  @IsString({ each: true })
  @ApiProperty({ type: [String], example: ['1 ovo', '2 colheres de tapioca'] })
  ingredientes: string[];

  @IsArray()
  @ArrayMinSize(1, { message: 'Informe pelo menos um passo do modo de preparo' })
  @IsString({ each: true })
  @ApiProperty({ type: [String], example: ['Misture os ingredientes', 'Asse na frigideira'] })
  modoPreparo: string[];
}
