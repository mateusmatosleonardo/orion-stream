import { GetUserByIdUseCase } from "@/user/application/use-cases/get-user-by-id.use-case";
import { IsNotEmpty, IsUUID } from "class-validator";

export class GetUserByIdParamsDto implements GetUserByIdUseCase.Input {
  @IsUUID("4", { message: "Id inválido" })
  @IsNotEmpty()
  id!: string;
}
