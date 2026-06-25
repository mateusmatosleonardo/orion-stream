import { SignUpUseCase } from "@/user/application/use-cases/signup.use-case";

import {
  IsEmail,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  IsStrongPassword,
  MaxLength,
  MinLength
} from "class-validator";

export class SignUpDto implements SignUpUseCase.Input {
  @IsString({ message: "Nome deve ser uma string" })
  @IsNotEmpty({ message: "Nome é obrigatório" })
  @MinLength(4, { message: "Nome deve ter no mínimo 4 caracteres" })
  @MaxLength(255, { message: "Nome deve ter no máximo 255 caracteres" })
  name!: string;

  @IsNotEmpty({ message: "E-mail é obrigatório" })
  @IsEmail({}, { message: "E-mail inválido" })
  @MaxLength(255, { message: "E-mail deve ter no máximo 255 caracteres" })
  email!: string;

  @IsNotEmpty({ message: "Número de telefone é obrigatório" })
  @IsPhoneNumber("BR", { message: "Número de telefone inválido" })
  phone!: string;

  @IsString({ message: "CPF deve ser uma string" })
  @IsNotEmpty({ message: "CPF é obrigatório" })
  @MaxLength(11, { message: "CPF deve ter no máximo 11 caracteres" })
  cpf!: string;

  @IsNotEmpty({ message: "Senha é obrigatória" })
  @IsStrongPassword(
    {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1
    },
    { message: "Senha deve ser uma senha forte" }
  )
  password!: string;
}
