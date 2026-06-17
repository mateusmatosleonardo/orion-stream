import {
  Controller,
  Post,
  Body,
  Inject,
  Get,
  Param
} from "@nestjs/common";
import { CreateReminderUseCase } from "../application/use-cases/create-reminder.use-case";
import { CreateReminderDto } from "./dtos/create-reminder.dto";
import { GetReminderByIdUseCase } from "../application/use-cases/get-reminder-by-id.use-case";
import { GetReminderByIdParamsDto } from "./dtos/get-reminder-by-id.params.dto";

@Controller("reminders")
export class ReminderController {
  @Inject(CreateReminderUseCase.UseCase)
  private createReminderUseCase!: CreateReminderUseCase.UseCase;

  @Inject(GetReminderByIdUseCase.UseCase)
  private getReminderByIdUseCase!: GetReminderByIdUseCase.UseCase;

  @Post()
  async create(@Body() createReminderDto: CreateReminderDto) {
    return this.createReminderUseCase.execute(createReminderDto);
  }

  @Get(":id")
  async getById(@Param() params: GetReminderByIdParamsDto) {
    return this.getReminderByIdUseCase.execute(params);
  }
}
