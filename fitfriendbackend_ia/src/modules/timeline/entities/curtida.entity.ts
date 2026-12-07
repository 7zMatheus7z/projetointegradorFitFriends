import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Usuario } from '../../usuarios/usuario.entity.js';
import { Pessoa } from '../../pessoas/pessoa.entity.js';
import type { Postagem } from './postagem.entity.js';

@Entity('curtidas')
@Unique('UQ_curtidas_postagem_usuario', ['postagemId', 'usuarioId'])
export class Curtida {
  @PrimaryGeneratedColumn('increment')
  @ApiProperty({ example: 1, description: 'ID numérico da curtida.' })
  id: number;

  @Column({ type: 'int' })
  @ApiProperty({ example: 1, description: 'ID da postagem curtida.' })
  postagemId: number;

  @ManyToOne('Postagem', (postagem: Postagem) => postagem.listaCurtidas, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'postagemId' })
  @ApiHideProperty()
  postagem?: Postagem;

  @Column({ type: 'varchar', length: 36 })
  @ApiProperty({
    example: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11',
    description: 'ID do usuário que curtiu a postagem.',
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

  @Column()
  @ApiProperty({
    example: '2026-12-06T01:00:00.000Z',
    description: 'Data/hora do registro da curtida em formato ISO.',
  })
  data: string;
}
