import { UseCase as DefaultUseCase } from "@/shared/application/use-cases/use-case";
import { BadRequestException } from "@/shared/application/errors/http-exceptions/bad-request.exception";
import {
  ReminderEntity,
  ScheduleType
} from "@/reminder/domain/entities/reminder.entity";
import { ReminderRepository } from "@/reminder/domain/repositories/reminder.repository";

export namespace CreateReminderUseCase {
  export type Input = {
    user_id: string;
    title: string;
    description?: string | null;
    schedule_type?: ScheduleType;
    time: Date | string;
    enabled?: boolean;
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
      const requiredFields: (keyof Input)[] = ["user_id", "title", "time"];

      const fields: Record<string, string> = {};

      requiredFields.forEach((field) => {
        if (!input[field]) {
          fields[field] = "Field required";
        }
      });

      if (Object.keys(fields).length > 0) {
        throw new BadRequestException("Input data not provided", fields);
      }

      const entity = new ReminderEntity({
        user_id: input.user_id,
        title: input.title,
        description: input.description ?? null,
        schedule_type: input.schedule_type ?? ScheduleType.ONCE,
        time: new Date(input.time),
        enabled: input.enabled ?? true
      });

      const reminder = await this.reminderRepository.insert(entity);

      return reminder.toJSON();
    }
  }
}
