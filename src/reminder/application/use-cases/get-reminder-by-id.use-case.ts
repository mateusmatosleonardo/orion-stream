import { BadRequestException } from "@/shared/application/errors/http-exceptions/bad-request.exception";
import { NotFoundException } from "@/shared/application/errors/http-exceptions/not-found.exception";
import { UseCase as DefaultUseCase } from "@/shared/application/use-cases/use-case";
import { ScheduleType } from "@/reminder/domain/entities/reminder.entity";
import { ReminderRepository } from "@/reminder/domain/repositories/reminder.repository";

export namespace GetReminderByIdUseCase {
  export type Input = {
    id: string;
  };

  export type Output = {
    id: string;
    user_id: string;
    title: string;
    description?: string | null;
    schedule_type: ScheduleType;
    time: Date;
    enabled: boolean;
    created_at: Date;
    updated_at: Date;
  };

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(
      private readonly reminderRepository: ReminderRepository.Repository
    ) {}

    async execute(input: Input): Promise<Output> {
      const { id } = input;

      if (!id) {
        throw new BadRequestException("Field required", {
          id: "Id is required"
        });
      }

      const reminder = await this.reminderRepository.findById(id);

      if (!reminder) {
        throw new NotFoundException("Reminder not found");
      }

      return reminder.toJSON();
    }
  }
}
