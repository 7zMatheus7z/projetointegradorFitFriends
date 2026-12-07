import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('esportes')
export class Esporte {
  @PrimaryGeneratedColumn('increment')
  @ApiProperty({ example: 1 })
  id: number;

  @Column({ length: 100, unique: true })
  @ApiProperty({ example: 'Futebol' })
  nome: string;

  @Column({ length: 100, unique: true })
  @ApiProperty({ example: 'futebol' })
  slug: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  @ApiPropertyOptional({ example: null, nullable: true })
  imagem: string | null;

  @CreateDateColumn()
  @ApiProperty({ description: 'Data de cadastro do esporte.' })
  dataCriacao: Date;
}
