import { Module } from "@nestjs/common";
import { UserController } from "./user.controller";
import { BcryptjsHashProvider } from "./hash-provider/bcryptjs-hash.provider";
import { HashProvider } from "@/shared/application/providers/hash-provider";
import { UserRepository } from "../domain/repositories/user.respository";
import { SignInUseCase } from "../application/use-cases/signin.use-case";
import { SignUpUseCase } from "../application/use-cases/signup.use-case";
import { GetUserByIdUseCase } from "../application/use-cases/get-user-by-id.use-case";
import { PrismaService } from "@/shared/infrastructure/database/prisma/prisma.service";
import { UserPrismaRepository } from "@/shared/infrastructure/database/prisma/repositories/user-prisma.repository";
import { AuthModule } from "@/auth/infrastructure/auth.module";

@Module({
  imports: [AuthModule],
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
      provide: "HashProvider",
      useClass: BcryptjsHashProvider
    },
    {
      provide: SignInUseCase.UseCase,
      useFactory: (
        userRepository: UserRepository.Repository,
        hashProvider: HashProvider
      ) => {
        return new SignInUseCase.UseCase(userRepository, hashProvider);
      },
      inject: ["UserRepository", "HashProvider"]
    },
    {
      provide: SignUpUseCase.UseCase,
      useFactory: (
        userRepository: UserRepository.Repository,
        hashProvider: HashProvider
      ) => {
        return new SignUpUseCase.UseCase(userRepository, hashProvider);
      },
      inject: ["UserRepository", "HashProvider"]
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
