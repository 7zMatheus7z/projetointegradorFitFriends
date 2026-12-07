import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";
export class Logindto {
    @IsEmail({}, { message: "Email inválido" })
    @ApiProperty({
                // Define um exemplo fictício de e-mail que aparecerá na documentação do Swagger
                example: 'erica.ribeiro@email.com',
                // Define a descrição do campo que será exibida no Swagger explicando seu formato e finalidade
                description: 'Tipo:String/email; Email do usuário, usado para login, identificação e comunicados'
            })
    email: string;
    @IsString()
    @ApiProperty({
                // Define um exemplo de senha para ilustrar o formato na documentação do Swagger
                example: 'senha123Segura!',
                description: 'Tipo:String; Senha usada para login, deve seguir padrão de segurança minimo, evitando padrões.'
            })
    senha: string;
}
