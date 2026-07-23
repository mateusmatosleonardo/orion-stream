import { HashProvider } from "@/shared/application/providers/hash-provider";
import { UseCase as DefaultUseCase } from "@/shared/application/use-cases/use-case";
import { ConflictException } from "@/shared/application/errors/http-exceptions/conflict.exception";
import { BadRequestException } from "@/shared/application/errors/http-exceptions/bad-request.exception";
import { UserEntity } from "@/user/domain/entities/user.entity";
import { UserRepository } from "@/user/domain/repositories/user.respository";
import { PlayerPosition } from "@/user/domain/enums/player-position.enum";

/**
 * Registers a new user account.
 */
export namespace SignUpUseCase {
  export type Input = {
    name: string;
    nick: string;
    email: string;
    position: PlayerPosition;
    password: string;
  };

  export type Output = {
    id: string;
  };

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(
      private readonly userRepository: UserRepository.Repository,
      private readonly hashProvider: HashProvider
    ) {}

    async execute(input: Input): Promise<Output> {
      const requiredFields: (keyof Input)[] = [
        "name",
        "nick",
        "email",
        "position",
        "password"
      ];

      const fields: Record<string, string> = {};

      requiredFields.forEach((field) => {
        if (!input[field]) {
          fields[field] = "Field required";
        }
      });

      if (Object.keys(fields).length > 0) {
        throw new BadRequestException("Input data not provided", fields);
      }

      const [emailExists, nickExists] = await Promise.all([
        this.userRepository.findByEmail(input.email),
        this.userRepository.findByNick(input.nick)
      ]);

      if (emailExists) {
        throw new ConflictException("Email already in use");
      }

      if (nickExists) {
        throw new ConflictException("Nick already in use");
      }

      const hashPassword = await this.hashProvider.hash(input.password);

      const entity = new UserEntity({
        ...input,
        password: hashPassword
      });

      const user = await this.userRepository.insert(entity);

      return { id: user.id };
    }
  }
}
