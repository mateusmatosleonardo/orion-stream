import { CreateUserUseCase } from "@/user/application/use-cases/create-user.use-case";
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from "class-validator";

export class CreateUserDto implements CreateUserUseCase.Input {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @MinLength(2)
  name!: string;

  @IsString()
  @IsNotEmpty()
  @IsEmail({}, { message: "E-mail inválido" })
  @MaxLength(255)
  email!: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  timezone?: string;
}
