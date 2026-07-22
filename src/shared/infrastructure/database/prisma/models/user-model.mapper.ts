import { UserEntity } from "@/user/domain/entities/user.entity";
import { PlayerPosition } from "@/user/domain/enums/player-position.enum";
import { UserRole } from "@/user/domain/enums/user-role.enum";
import { User } from "@prisma/client";

export class UserModelMapper {
  static toEntity(model: User) {
    const data = {
      name: model.name,
      nick: model.nick,
      email: model.email,
      position: model.position as PlayerPosition,
      role: model.role as UserRole,
      password: model.password,
      created_at: model.created_at,
      updated_at: model.updated_at
    };

    return new UserEntity(data, model.id);
  }
}
