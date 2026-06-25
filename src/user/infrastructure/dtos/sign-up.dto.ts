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
  @MaxLength(255, { message: "Nome deve ter no máximo 255 caracteres" })
  @MinLength(4, { message: "Nome deve ter no mínimo 4 caracteres" })
  @IsString({ message: "Nome deve ser uma string" })
  @IsNotEmpty({ message: "Nome é obrigatório" })
  name!: string;

  @MaxLength(255, { message: "E-mail deve ter no máximo 255 caracteres" })
  @IsEmail({}, { message: "E-mail inválido" })
  @IsNotEmpty({ message: "E-mail é obrigatório" })
  email!: string;

  @IsPhoneNumber("BR", { message: "Número de telefone inválido" })
  @IsNotEmpty({ message: "Número de telefone é obrigatório" })
  phone!: string;

  @MaxLength(11, { message: "CPF deve ter no máximo 11 caracteres" })
  @IsString({ message: "CPF deve ser uma string" })
  @IsNotEmpty({ message: "CPF é obrigatório" })
  cpf!: string;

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
  @IsNotEmpty({ message: "Senha é obrigatória" })
  password!: string;
}
