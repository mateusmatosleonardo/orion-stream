import { BadRequestException } from "@/shared/application/errors/http-exceptions/bad-request.exception";
import { UseCase as DefaultUseCase } from "@/shared/application/use-cases/use-case";
import { ScheduleType } from "@/reminder/domain/entities/reminder.entity";
import { ReminderRepository } from "@/reminder/domain/repositories/reminder.repository";

export namespace GetRemindersByUserIdUseCase {
  export type Input = {
    user_id: string;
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
  }[];

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(
      private readonly reminderRepository: ReminderRepository.Repository
    ) {}

    async execute(input: Input): Promise<Output> {
      const { user_id } = input;

      if (!user_id) {
        throw new BadRequestException("Field required", {
          user_id: "Id is required"
        });
      }

      const reminders =
        await this.reminderRepository.findByUserId(user_id);

      return reminders.map((reminder) => reminder.toJSON());
    }
  }
}
