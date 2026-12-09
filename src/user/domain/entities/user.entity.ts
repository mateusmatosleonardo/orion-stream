import { Entity } from "@/shared/domain/entities/entity";
import { PlayerPosition } from "@/user/domain/enums/player-position.enum";
import { UserRole } from "@/user/domain/enums/user-role.enum";

export type UserProps = {
  name: string;
  nick: string;
  email: string;
  position: PlayerPosition;
  role?: UserRole;
  password: string;
  created_at?: Date;
  updated_at?: Date;
};

export class UserEntity extends Entity<UserProps> {
  constructor(props: UserProps, id?: string) {
    super({ ...props, role: props.role ?? UserRole.COMMON }, id);
  }

  private validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  get name() {
    return this.props.name;
  }

  get nick() {
    return this.props.nick;
  }

  get email() {
    return this.props.email;
  }

  get position() {
    return this.props.position;
  }

  get role() {
    return this.props.role as UserRole;
  }

  get password() {
    return this.props.password;
  }

  get createdAt() {
    return this.props.created_at;
  }

  get updatedAt() {
    return this.props.updated_at;
  }

  private set name(name: string) {
    this.props.name = name;
  }

  private set nick(nick: string) {
    this.props.nick = nick;
  }

  private set email(email: string) {
    if (!this.validateEmail(email)) {
      throw Error("Invalid email format");
    }
    this.props.email = email;
  }

  private set position(position: PlayerPosition) {
    this.props.position = position;
  }

  private set role(role: UserRole) {
    this.props.role = role;
  }

  private set password(password: string) {
    this.props.password = password;
  }

  toJSON(): Required<{ id: string } & UserProps> {
    return {
      id: this.id,
      ...this.props
    } as Required<{ id: string } & UserProps>;
  }
}
