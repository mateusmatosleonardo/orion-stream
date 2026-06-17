import {
  ReminderEntity,
  ScheduleType
} from "@/reminder/domain/entities/reminder.entity";
import { Reminder } from "@prisma/client";

export class ReminderModelMapper {
  static toEntity(model: Reminder) {
    const data = {
      user_id: model.user_id,
      title: model.title,
      description: model.description,
      schedule_type: model.schedule_type as ScheduleType,
      time: model.time,
      enabled: model.enabled,
      created_at: model.created_at,
      updated_at: model.updated_at
    };

    return new ReminderEntity(data, model.id);
  }
}
