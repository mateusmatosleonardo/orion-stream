import {
  Controller,
  Post,
  Body,
  Inject,
  Get,
  Param
} from "@nestjs/common";
import { SignUpUseCase } from "../application/use-cases/signup.use-case";
import { SignUpDto } from "./dtos/sign-up.dto";
import { GetUserByIdUseCase } from "../application/use-cases/get-user-by-id.use-case";
import { GetUserByIdParamsDto } from "./dtos/get-user-by-id.params.dto";

@Controller("users")
export class UserController {
  @Inject(SignUpUseCase.UseCase)
  private signUpUseCase!: SignUpUseCase.UseCase;

  @Inject(GetUserByIdUseCase.UseCase)
  private getUserByIdUseCase!: GetUserByIdUseCase.UseCase;

  @Post()
  async create(@Body() signUpDto: SignUpDto) {
    return this.signUpUseCase.execute(signUpDto);
  }

  @Get(":id")
  async getById(@Param() params: GetUserByIdParamsDto) {
    return this.getUserByIdUseCase.execute(params);
  }
}
