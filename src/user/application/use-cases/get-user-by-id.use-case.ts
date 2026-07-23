import { BadRequestException } from "@/shared/application/errors/http-exceptions/bad-request.exception";
import { NotFoundException } from "@/shared/application/errors/http-exceptions/not-found.exception";
import { UseCase as DefaultUseCase } from "@/shared/application/use-cases/use-case";
import { UserRepository } from "@/user/domain/repositories/user.respository";
import { PlayerPosition } from "@/user/domain/enums/player-position.enum";

/**
 * Retrieves a user profile by id.
 */
export namespace GetUserByIdUseCase {
  export type Input = {
    id: string;
  };

  export type Output = {
    id: string;
    name: string;
    nick: string;
    email: string;
    position: PlayerPosition;
    created_at: Date;
    updated_at: Date;
  };

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(
      private readonly userRepository: UserRepository.Repository
    ) {}

    async execute(input: Input): Promise<Output> {
      const { id } = input;

      if (!id) {
        throw new BadRequestException("Field required", {
          id: "Id is required"
        });
      }

      const user = await this.userRepository.findById(input.id);

      if (!user) {
        throw new NotFoundException("User not found");
      }

      return {
        id: user.id,
        name: user.name,
        nick: user.nick,
        email: user.email,
        position: user.position,
        created_at: user.createdAt as Date,
        updated_at: user.updatedAt as Date
      };
    }
  }
}
