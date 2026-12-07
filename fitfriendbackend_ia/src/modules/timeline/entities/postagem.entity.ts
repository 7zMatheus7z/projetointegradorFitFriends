import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Usuario } from '../../usuarios/usuario.entity.js';
import type { Comentario } from './comentario.entity.js';
import type { Curtida } from './curtida.entity.js';

@Entity('tb_postagens')
export class Postagem {
  @PrimaryGeneratedColumn('increment')
  @ApiProperty({ example: 1, description: 'ID numérico da postagem.' })
  id: number;

  @Column({ type: 'varchar', length: 36 })
  @ApiProperty({
    example: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11',
    description: 'ID do usuário autor da postagem.',
  })
  usuarioId: string;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'usuarioId' })
  @ApiHideProperty()
  usuario?: Usuario;

  @Column()
  @ApiProperty({ example: 'Erica Ribeiro', description: 'Nome do autor da postagem.' })
  autor: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @ApiPropertyOptional({
    example: null,
    nullable: true,
    description: 'URL opcional do avatar do autor.',
  })
  avatar: string | null;

  @Column({ type: 'text' })
  @ApiProperty({ example: 'Treino de pernas concluído!', description: 'Conteúdo da postagem.' })
  conteudo: string;

  @Column({ type: 'int', default: 0 })
  @ApiProperty({ example: 0, description: 'Quantidade de curtidas.' })
  curtidas: number;

  @Column({ type: 'int', default: 0 })
  @ApiProperty({ example: 0, description: 'Quantidade de comentários.' })
  comentarios: number;

  @Column()
  @ApiProperty({
    example: '2026-12-06T01:00:00.000Z',
    description: 'Data/hora de criação em formato ISO.',
  })
  data: string;

  @OneToMany('Comentario', (comentario: Comentario) => comentario.postagem)
  @ApiPropertyOptional({
    description: 'Lista de comentários associados à postagem.',
    isArray: true,
  })
  listaComentarios?: Comentario[];

  @OneToMany('Curtida', (curtida: Curtida) => curtida.postagem)
  @ApiPropertyOptional({
    description: 'Lista de curtidas registradas para a postagem.',
    isArray: true,
  })
  listaCurtidas?: Curtida[];
}
