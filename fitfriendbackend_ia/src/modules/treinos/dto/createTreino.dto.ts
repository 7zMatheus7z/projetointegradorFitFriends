import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID, MinLength } from 'class-validator';

export class CreateTreinoDto {
  @IsString()
  @IsNotEmpty({ message: 'O título do esporte/treino é obrigatório' })
  @ApiProperty({ example: 'Musculação', description: 'Título do esporte ou treino.' })
  titulo: string;

  @IsString()
  @IsNotEmpty({ message: 'A descrição sobre o esporte é obrigatória' })
  @MinLength(3, { message: 'A descrição deve ter no mínimo 3 caracteres' })
  @ApiProperty({ example: 'Treino de hipertrofia 4x por semana', description: 'Descrição do treino.' })
  descricao: string;

  @IsUUID('4', { message: 'O ID do usuário deve ser um UUID válido' })
  @IsNotEmpty({ message: 'O ID do usuário é obrigatório' })
  @ApiProperty({
    example: '9ef9f920-c451-4e86-ad02-275f482d329b',
    description: 'UUID v4 do usuário dono do treino.',
  })
  usuarioId: string;
}
