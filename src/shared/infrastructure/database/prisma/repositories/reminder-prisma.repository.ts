import { ReminderRepository } from "@/reminder/domain/repositories/reminder.repository";
import { PrismaService } from "../prisma.service";
import { ReminderEntity } from "@/reminder/domain/entities/reminder.entity";
import { ReminderModelMapper } from "../models/reminder-model.mapper";
import { ScheduleType as PrismaScheduleType } from "@prisma/client";

export class ReminderPrismaRepository
  implements ReminderRepository.Repository
{
  constructor(private prismaService: PrismaService) {}

  async findByUserId(userId: string): Promise<ReminderEntity[]> {
    const reminders = await this.prismaService.reminder.findMany({
      where: { user_id: userId }
    });
    return reminders.map((reminder) =>
      ReminderModelMapper.toEntity(reminder)
    );
  }

  async findById(id: string): Promise<ReminderEntity | null> {
    const reminder = await this.prismaService.reminder.findUnique({
      where: { id }
    });

    return reminder ? ReminderModelMapper.toEntity(reminder) : null;
  }

  async insert(entity: ReminderEntity): Promise<ReminderEntity> {
    const reminder = await this.prismaService.reminder.create({
      data: {
        id: entity.id,
        user_id: entity.userId,
        title: entity.title,
        description: entity.description,
        schedule_type: entity.scheduleType as PrismaScheduleType,
        time: entity.time,
        enabled: entity.enabled
      }
    });
    return ReminderModelMapper.toEntity(reminder);
  }

  findAll(): Promise<ReminderEntity[]> {
    throw new Error("Method not implemented.");
  }

  update(entity: ReminderEntity): Promise<void> {
    void entity;
    throw new Error("Method not implemented.");
  }

  delete(id: string): Promise<void> {
    void id;
    throw new Error("Method not implemented.");
  }
}
