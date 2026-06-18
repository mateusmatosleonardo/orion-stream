import { GetRemindersByUserIdUseCase } from "@/reminder/application/use-cases/get-reminders-by-user-id.use-case";
import { IsNotEmpty, IsUUID } from "class-validator";

export class GetRemindersByUserIdParamsDto
  implements GetRemindersByUserIdUseCase.Input
{
  @IsUUID("4", { message: "Id inválido" })
  @IsNotEmpty()
  user_id!: string;
}
