import { RepositoryInterface } from "@/shared/domain/repositories/repository-contracts";
import { ReminderEntity } from "../entities/reminder.entity";

export namespace ReminderRepository {
  export interface Repository extends RepositoryInterface<ReminderEntity> {
    findByUserId(userId: string): Promise<ReminderEntity[]>;
  }
}
