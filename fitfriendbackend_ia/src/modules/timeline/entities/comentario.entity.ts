import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Usuario } from '../../usuarios/usuario.entity.js';
import { Pessoa } from '../../pessoas/pessoa.entity.js';
import type { Postagem } from './postagem.entity.js';

@Entity('comentarios')
export class Comentario {
  @PrimaryGeneratedColumn('increment')
  @ApiProperty({ example: 1, description: 'ID numérico do comentário.' })
  id: number;

  @Column({ type: 'int' })
  @ApiProperty({ example: 1, description: 'ID da postagem comentada.' })
  postagemId: number;

  @ManyToOne('Postagem', (postagem: Postagem) => postagem.listaComentarios, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'postagemId' })
  @ApiHideProperty()
  postagem?: Postagem;

  @Column({ type: 'varchar', length: 36 })
  @ApiProperty({
    example: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11',
    description: 'ID do usuário que fez o comentário.',
  })
  usuarioId: string;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'usuarioId' })
  @ApiHideProperty()
  usuario?: Usuario;

  @Column({ type: 'varchar', length: 36, nullable: true })
  @ApiPropertyOptional({
    example: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11',
    nullable: true,
    description: 'ID da pessoa na tabela pessoas.',
  })
  pessoaId: string | null;

  @ManyToOne(() => Pessoa, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'pessoaId' })
  @ApiHideProperty()
  pessoa?: Pessoa | null;

  @Column({ length: 255 })
  @ApiProperty({ example: 'Erica Ribeiro', description: 'Nome do autor do comentário.' })
  autor: string;

  @Column({ type: 'text' })
  @ApiProperty({ example: 'Parabéns pelo treino!', description: 'Texto do comentário.' })
  conteudo: string;

  @Column()
  @ApiProperty({
    example: '2026-12-06T01:00:00.000Z',
    description: 'Data/hora de criação em formato ISO.',
  })
  data: string;
}
