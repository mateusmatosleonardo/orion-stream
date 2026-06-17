import { UseCase as DefaultUseCase } from "@/shared/application/use-cases/use-case";
import { ConflictException } from "@/shared/application/errors/http-exceptions/conflict.exception";
import { BadRequestException } from "@/shared/application/errors/http-exceptions/bad-request.exception";
import { UserEntity } from "@/user/domain/entities/user.entity";
import { UserRepository } from "@/user/domain/repositories/user.respository";

export namespace CreateUserUseCase {
  export type Input = {
    name: string;
    email: string;
    timezone?: string;
  };

  export type Output = {
    id: string;
    name: string;
    email: string;
    timezone: string;
    created_at: Date;
    updated_at: Date;
  };

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(private readonly userRepository: UserRepository.Repository) {}

    async execute(input: Input): Promise<Output> {
      const requiredFields: (keyof Input)[] = ["name", "email"];

      const fields: Record<string, string> = {};

      requiredFields.forEach((field) => {
        if (!input[field]) {
          fields[field] = "Field required";
        }
      });

      if (Object.keys(fields).length > 0) {
        throw new BadRequestException("Input data not provided", fields);
      }

      const emailExists = await this.userRepository.findByEmail(input.email);

      if (emailExists) {
        throw new ConflictException("Email already in use");
      }

      const entity = new UserEntity({
        name: input.name,
        email: input.email,
        timezone: input.timezone ?? "America/Sao_Paulo"
      });

      const user = await this.userRepository.insert(entity);

      return user.toJSON();
    }
  }
}
