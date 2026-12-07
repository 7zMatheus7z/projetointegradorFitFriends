import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CurtirPostagemDTO {
  @IsString()
  @IsNotEmpty({ message: 'O ID do usuário é obrigatório' })
  @ApiProperty({
    example: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11',
    description: 'ID do usuário que está curtindo ou descurtindo a postagem.',
  })
  usuarioId: string;
}
