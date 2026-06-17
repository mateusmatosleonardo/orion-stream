import { CreateReminderUseCase } from "@/reminder/application/use-cases/create-reminder.use-case";
import { ScheduleType } from "@/reminder/domain/entities/reminder.entity";
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength
} from "class-validator";

export class CreateReminderDto implements CreateReminderUseCase.Input {
  @IsUUID("4", { message: "user_id inválido" })
  @IsNotEmpty()
  user_id!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title!: string;

  @IsString()
  @IsOptional()
  description?: string | null;

  @IsEnum(ScheduleType)
  @IsOptional()
  schedule_type?: ScheduleType;

  @IsDateString()
  @IsNotEmpty()
  time!: string;

  @IsBoolean()
  @IsOptional()
  enabled?: boolean;
}
