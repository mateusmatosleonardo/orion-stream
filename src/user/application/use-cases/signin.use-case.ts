import { UserRepository } from "@/user/domain/repositories/user.respository";
import { HashProvider } from "@/shared/application/providers/hash-provider";
import { UseCase as DefaultUseCase } from "@/shared/application/use-cases/use-case";
import { BadRequestException } from "@/shared/application/errors/http-exceptions/bad-request.exception";
import { UnauthorizedException } from "@/shared/application/errors/http-exceptions/unauthorized.exception";

/**
 * Authenticates a user with email and password.
 */
export namespace SignInUseCase {
  export type Input = {
    email: string;
    password: string;
  };

  export type Output = {
    id: string;
  };

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(
      private userRepository: UserRepository.Repository,
      private hashProvider: HashProvider
    ) {}

    async execute(input: Input): Promise<Output> {
      const { email, password } = input;

      if (!email || !password) {
        throw new BadRequestException("Input data not provided");
      }

      const entity = await this.userRepository.findByEmail(email);

      // Do not change: always throw Unauthorized with the same message as an
      // invalid password. Returning NotFound (or a different message) would
      // reveal whether the email exists (user enumeration).
      if (!entity) {
        throw new UnauthorizedException("Invalid credentials");
      }

      const hashPasswordMatches = await this.hashProvider.compare(
        password,
        entity.password
      );

      if (!hashPasswordMatches) {
        throw new UnauthorizedException("Invalid credentials");
      }

      return {
        id: entity.id
      };
    }
  }
}
