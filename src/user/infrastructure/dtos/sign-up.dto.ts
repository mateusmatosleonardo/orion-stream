import { SignUpUseCase } from "@/user/application/use-cases/signup.use-case";
import { PlayerPosition } from "@/user/domain/enums/player-position.enum";

import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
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

  @MaxLength(50, { message: "Apelido deve ter no máximo 50 caracteres" })
  @MinLength(2, { message: "Apelido deve ter no mínimo 2 caracteres" })
  @IsString({ message: "Apelido deve ser uma string" })
  @IsNotEmpty({ message: "Apelido é obrigatório" })
  nick!: string;

  @MaxLength(255, { message: "E-mail deve ter no máximo 255 caracteres" })
  @IsEmail({}, { message: "E-mail inválido" })
  @IsNotEmpty({ message: "E-mail é obrigatório" })
  email!: string;

  @IsEnum(PlayerPosition, { message: "Posição inválida" })
  @IsNotEmpty({ message: "Posição é obrigatória" })
  position!: PlayerPosition;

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
