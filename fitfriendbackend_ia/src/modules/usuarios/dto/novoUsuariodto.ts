import { IsEmail, IsNumber, IsString, MinLength } from "class-validator";
import { EmailUnico } from "../validainfo/emailValidainfo.js";
import { SenhaForte } from "../validainfo/senhaValidainfo.js";
import { ApiProperty } from "@nestjs/swagger";

export class novoUsuariodto {

    @IsString()
    @ApiProperty({
        example: 'Erika Silva', // Exemplo fictício de nome para a documentação
        description: 'Tipo:String; Nome usado para identificar o usuário em telas, cadastros e etc' // Descrição explicativa no Swagger
    })
    nome: string;
    
    @IsNumber()
    @ApiProperty({
        example: 18, // Exemplo de idade para a documentação
        description: 'Tipo:Number; Idade do usuario, apenas visual' // Descrição explicativa no Swagger
    })
    
    idade: number;
    
    @IsString()
    @ApiProperty({
        example: 'Bauru', // Exemplo do nome da cidade
        description: 'Tipo:String; Cidade do usuário.' // Descrição explicativa no Swagger
    })
    cidade: string;
    
    @IsEmail()
    @EmailUnico({message:"Ja existe um usuario com esse email."})

    // Valida se o campo 'email' é do tipo texto (string)
    @IsString()
    @ApiProperty({
        example: 'robertosilva@hotmail.com', // Exemplo de e-mail para a documentação
        description: 'Tipo:String/email; Email do usuário, usado para login, identificação e comunicados' // Descrição explicativa no Swagger
    })
    email: string;
    
    @IsString()
    @ApiProperty({
        example: '9999999-9999', // Exemplo de telefone formatado
        description: 'Tipo:String; telefone do usuário' // Descrição explicativa no Swagger
    })
    telefone: string;
    
    @IsString()
    @SenhaForte({message:"Senha fraca"})
    
    @ApiProperty({
        example: 'Senha123Segura!', // Exemplo de senha válida para ilustrar na documentação
        description: 'Tipo:String; Senha usada para login, deve seguir padrão de segurança minimo, evitando padrões.' // Descrição explicativa no Swagger
    })
    senha: string; 
    
    @IsString()
    @ApiProperty({
        example: 'Rua Engenheiro Saint Martin, bairo Centro, numero 1020', // Exemplo de endereço completo
        description: 'Tipo:String; Endereço do usuário' // Descrição explicativa no Swagger
    })
    endereco: string;

    @IsString()
    @ApiProperty({
        example: 'novo campo', // Exemplo para a documentação do novo campo
        description: 'novo campo' // Descrição informando a finalidade do novo campo
    })
    novocampo: string;
}

