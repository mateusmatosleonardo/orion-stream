import { SignInUseCase } from "@/user/application/use-cases/signin.use-case";
import { IsEmail, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class SignInDto implements SignInUseCase.Input {
  @MaxLength(255, { message: "E-mail deve ter no máximo 255 caracteres" })
  @IsEmail({}, { message: "E-mail inválido" })
  @IsNotEmpty({ message: "E-mail é obrigatório" })
  email!: string;

  @IsString({ message: "Senha deve ser uma string" })
  @IsNotEmpty({ message: "Senha é obrigatória" })
  password!: string;
}
