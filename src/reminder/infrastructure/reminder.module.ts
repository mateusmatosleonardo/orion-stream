import { Module } from "@nestjs/common";
import { ReminderController } from "./reminder.controller";
import { ReminderRepository } from "../domain/repositories/reminder.repository";
import { CreateReminderUseCase } from "../application/use-cases/create-reminder.use-case";
import { GetReminderByIdUseCase } from "../application/use-cases/get-reminder-by-id.use-case";
import { GetRemindersByUserIdUseCase } from "../application/use-cases/get-reminders-by-user-id.use-case";
import { PrismaService } from "@/shared/infrastructure/database/prisma/prisma.service";
import { ReminderPrismaRepository } from "@/shared/infrastructure/database/prisma/repositories/reminder-prisma.repository";

@Module({
  imports: [],
  controllers: [ReminderController],
  providers: [
    {
      provide: "PrismaService",
      useClass: PrismaService
    },
    {
      provide: "ReminderRepository",
      useFactory: (prismaService: PrismaService) => {
        return new ReminderPrismaRepository(prismaService);
      },
      inject: ["PrismaService"]
    },
    {
      provide: CreateReminderUseCase.UseCase,
      useFactory: (reminderRepository: ReminderRepository.Repository) => {
        return new CreateReminderUseCase.UseCase(reminderRepository);
      },
      inject: ["ReminderRepository"]
    },
    {
      provide: GetReminderByIdUseCase.UseCase,
      useFactory: (reminderRepository: ReminderRepository.Repository) => {
        return new GetReminderByIdUseCase.UseCase(reminderRepository);
      },
      inject: ["ReminderRepository"]
    },
    {
      provide: GetRemindersByUserIdUseCase.UseCase,
      useFactory: (reminderRepository: ReminderRepository.Repository) => {
        return new GetRemindersByUserIdUseCase.UseCase(reminderRepository);
      },
      inject: ["ReminderRepository"]
    }
  ]
})
export class ReminderModule {}
