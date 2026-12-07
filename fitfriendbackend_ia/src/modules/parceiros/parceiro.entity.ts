import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('parceiros')
export class Parceiro {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty({ example: '0b6f1c1e-1f0e-4a3b-9a55-2f8d3c1d9e11' })
  id: string;

  @Column({ length: 255 })
  @ApiProperty({ example: 'Arena Bauru', description: 'Nome do parceiro ou local de treino.' })
  nome: string;

  @Column({ length: 100 })
  @ApiProperty({ example: 'Futevôlei', description: 'Modalidade esportiva principal.' })
  esporte: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  @ApiPropertyOptional({ example: 'Bauru', nullable: true })
  cidade: string | null;

  @Column({ type: 'text', nullable: true })
  @ApiPropertyOptional({ example: 'Quadras abertas todos os dias.', nullable: true })
  descricao: string | null;

  @CreateDateColumn()
  @ApiProperty({ description: 'Data de cadastro do parceiro.' })
  dataCriacao: Date;
}
