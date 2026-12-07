import { IsEmail, IsNumber, IsOptional, IsString } from "class-validator";
import { SenhaForte } from "../validainfo/senhaValidainfo.js";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class alterUsuariodto {
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({
        example: 'Erica Ribeiro', // Exemplo fictício do nome para a documentação
        description: 'Tipo:String; Nome usado para identificar o usuário em telas, cadastros e etc' // Descrição no Swagger
    })
    nome: string;

    @IsNumber()
    @IsOptional()
    @ApiPropertyOptional({
            example: 18, // Exemplo de idade para a documentação
            description: 'Tipo:Number; Idade do usuario, apenas visual' // Descrição no Swagger
        })
    idade: number;
    
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({
            example: 'Bauru', // Exemplo do nome da cidade
            description: 'Tipo:String; Cidade do usuário.' // Descrição no Swagger
        })
    cidade: string;
    
    @IsEmail()
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({
            example: 'felipe.silva.bianchi@gmail.com', // Exemplo de e-mail para a documentação
            description: 'Tipo:String/email; Email do usuário, usado para login, identificação e comunicados' // Descrição no Swagger
        })
    email: string;
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({
            example: '9999999-9999', // Exemplo de telefone formatado
            description: 'Tipo:String; telefone do usuário' // Descrição no Swagger
        })
    telefone: string;
    
    @IsString()
    @SenhaForte({message:"Senha fraca"})
    @IsOptional()
    @ApiPropertyOptional({
            example: '#alocarsenha', // Exemplo de senha válida para a documentação
            description: 'Tipo:String; Senha usada para login, deve seguir padrão de segurança minimo, evitando padrões.' // Descrição no Swagger
        })
    senha: string; 
    
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({
            example: 'Rua Engenheiro Saint Martin, Bairro Centro, numero 1021', // Exemplo de endereço completo
            description: 'Tipo:String; Endereço do usuário' // Descrição no Swagger
        })
    endereco: string;
}
