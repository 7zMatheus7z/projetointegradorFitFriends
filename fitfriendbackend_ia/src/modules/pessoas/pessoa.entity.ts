import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity.js';

@Entity('pessoas')
export class Pessoa {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty({ example: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11', description: 'UUID da pessoa.' })
  id: string;

  @Column({ type: 'varchar', length: 36, nullable: true, unique: true })
  @ApiPropertyOptional({
    example: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11',
    nullable: true,
    description: 'UUID do usuário associado na tabela usuarios.',
  })
  usuarioId: string | null;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'usuarioId' })
  @ApiHideProperty()
  usuario?: Usuario | null;

  @Column({ length: 255 })
  @ApiProperty({ example: 'Erica Ribeiro', description: 'Nome completo da pessoa.' })
  nome: string;

  @Column({ type: 'int', nullable: true })
  @ApiPropertyOptional({ example: 25, nullable: true, description: 'Idade da pessoa.' })
  idade: number | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @ApiPropertyOptional({ example: 'Bauru', nullable: true, description: 'Cidade da pessoa.' })
  cidade: string | null;

  @Column({ length: 255, unique: true })
  @ApiProperty({ example: 'erica.ribeiro@email.com', description: 'E-mail único da pessoa.' })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @ApiPropertyOptional({ example: '(14) 99999-9999', nullable: true, description: 'Telefone de contato.' })
  telefone: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @ApiPropertyOptional({ example: 'Rua Exemplo, 123', nullable: true, description: 'Endereço.' })
  endereco: string | null;

  @CreateDateColumn()
  @ApiProperty({ description: 'Data de criação do registro.' })
  dataCriacao: Date;
}
