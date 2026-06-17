import {
  Controller,
  Post,
  Body,
  Inject,
  Get,
  Param
} from "@nestjs/common";
import { CreateUserUseCase } from "../application/use-cases/create-user.use-case";
import { CreateUserDto } from "./dtos/create-user.dto";
import { GetUserByIdUseCase } from "../application/use-cases/get-user-by-id.use-case";
import { GetUserByIdParamsDto } from "./dtos/get-user-by-id.params.dto";

@Controller("users")
export class UserController {
  @Inject(CreateUserUseCase.UseCase)
  private createUserUseCase!: CreateUserUseCase.UseCase;

  @Inject(GetUserByIdUseCase.UseCase)
  private getUserByIdUseCase!: GetUserByIdUseCase.UseCase;

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.createUserUseCase.execute(createUserDto);
  }

  @Get(":id")
  async getById(@Param() params: GetUserByIdParamsDto) {
    return this.getUserByIdUseCase.execute(params);
  }
}
