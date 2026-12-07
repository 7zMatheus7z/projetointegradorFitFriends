import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('receitas')
export class Receita {
  @PrimaryGeneratedColumn('increment')
  @ApiProperty({ example: 1 })
  id: number;

  @Column({ length: 255 })
  @ApiProperty({ example: 'Crepioca Recheada de Frango' })
  nome: string;

  @Column({ length: 100 })
  @ApiProperty({ example: 'Café da Manhã' })
  categoria: string;

  @Column({ length: 50 })
  @ApiProperty({ example: '10 min' })
  tempo: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  @ApiPropertyOptional({ example: null, nullable: true })
  imagem: string | null;

  @Column({ type: 'simple-json' })
  @ApiProperty({ type: [String] })
  ingredientes: string[];

  @Column({ type: 'simple-json' })
  @ApiProperty({ type: [String] })
  modoPreparo: string[];

  @CreateDateColumn()
  @ApiProperty({ description: 'Data de cadastro da receita.' })
  dataCriacao: Date;
}
