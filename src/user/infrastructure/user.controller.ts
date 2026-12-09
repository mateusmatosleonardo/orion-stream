import {
  Controller,
  Post,
  Body,
  Inject,
  Get,
  Param,
  UseGuards
} from "@nestjs/common";
import { SignInUseCase } from "../application/use-cases/signin.use-case";
import { SignInDto } from "./dtos/sign-in.dto";
import { SignUpUseCase } from "../application/use-cases/signup.use-case";
import { SignUpDto } from "./dtos/sign-up.dto";
import { GetUserByIdUseCase } from "../application/use-cases/get-user-by-id.use-case";
import { GetUserByIdParamsDto } from "./dtos/get-user-by-id.params.dto";
import { AuthService } from "@/auth/infrastructure/auth.service";
import { AuthGuard } from "@/auth/infrastructure/guards/auth.guard";

@Controller()
export class UserController {
  @Inject(SignInUseCase.UseCase)
  private signinUseCase!: SignInUseCase.UseCase;

  @Inject(SignUpUseCase.UseCase)
  private signUpUseCase!: SignUpUseCase.UseCase;

  @Inject(GetUserByIdUseCase.UseCase)
  private getUserByIdUseCase!: GetUserByIdUseCase.UseCase;

  @Inject(AuthService)
  private authService!: AuthService;

  @Post("auth/sign-in")
  async signIn(@Body() signinDto: SignInDto) {
    const output = await this.signinUseCase.execute(signinDto);
    return this.authService.generateJwt(output.id);
  }

  @Post("auth/sign-up")
  async signUp(@Body() signUpDto: SignUpDto) {
    return this.signUpUseCase.execute(signUpDto);
  }

  @UseGuards(AuthGuard)
  @Get("users/:id")
  async getUserById(@Param() params: GetUserByIdParamsDto) {
    return this.getUserByIdUseCase.execute({ id: params.id });
  }
}
