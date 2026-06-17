import { Module } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UserRepository } from "../domain/repositories/user.respository";
import { CreateUserUseCase } from "../application/use-cases/create-user.use-case";
import { GetUserByIdUseCase } from "../application/use-cases/get-user-by-id.use-case";
import { PrismaService } from "@/shared/infrastructure/database/prisma/prisma.service";
import { UserPrismaRepository } from "@/shared/infrastructure/database/prisma/repositories/user-prisma.repository";

@Module({
  imports: [],
  controllers: [UserController],
  providers: [
    {
      provide: "PrismaService",
      useClass: PrismaService
    },
    {
      provide: "UserRepository",
      useFactory: (prismaService: PrismaService) => {
        return new UserPrismaRepository(prismaService);
      },
      inject: ["PrismaService"]
    },
    {
      provide: CreateUserUseCase.UseCase,
      useFactory: (userRepository: UserRepository.Repository) => {
        return new CreateUserUseCase.UseCase(userRepository);
      },
      inject: ["UserRepository"]
    },
    {
      provide: GetUserByIdUseCase.UseCase,
      useFactory: (userRepository: UserRepository.Repository) => {
        return new GetUserByIdUseCase.UseCase(userRepository);
      },
      inject: ["UserRepository"]
    }
  ]
})
export class UserModule {}
