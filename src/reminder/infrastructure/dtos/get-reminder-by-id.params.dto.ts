import { GetReminderByIdUseCase } from "@/reminder/application/use-cases/get-reminder-by-id.use-case";
import { IsNotEmpty, IsUUID } from "class-validator";

export class GetReminderByIdParamsDto
  implements GetReminderByIdUseCase.Input
{
  @IsUUID("4", { message: "Id inválido" })
  @IsNotEmpty()
  id!: string;
}
