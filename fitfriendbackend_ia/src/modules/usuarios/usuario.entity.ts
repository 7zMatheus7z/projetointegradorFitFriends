import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import * as bcrypt from 'bcrypt';
import type { Treino } from '../treinos/treino.entity.js';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nome: string;

  @Column({ type: 'int' })
  idade: number;

  @Column({ nullable: true })
  cidade: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  telefone: string;

  @Column()
  senha: string;

  @Column({ nullable: true })
  endereco: string;

  @OneToMany('Treino', (treino: Treino) => treino.usuario)
  treinos: Treino[];

  constructor(
    id?: string,
    nome?: string,
    idade?: number,
    cidade?: string,
    email?: string,
    telefone?: string,
    senha?: string,
    endereco?: string,
  ) {
    if (id) this.id = id;
    if (nome) this.nome = nome;
    if (idade) this.idade = idade;
    if (cidade) this.cidade = cidade;
    if (email) this.email = email;
    if (telefone) this.telefone = telefone;
    if (senha) this.senha = senha;
    if (endereco) this.endereco = endereco;
  }

  trocaSenha(senha: string) {
    const saltOrRounds = 10;
    this.senha = bcrypt.hashSync(senha, saltOrRounds);
  }

  login(senha: string) {
    return bcrypt.compareSync(senha, this.senha);
  }
}
