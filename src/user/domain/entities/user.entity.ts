import { Entity } from "@/shared/domain/entities/entity";

export type UserProps = {
  name: string;
  email: string;
  timezone: string;
  created_at?: Date;
  updated_at?: Date;
};

export class UserEntity extends Entity<UserProps> {
  constructor(props: UserProps, id?: string) {
    super(props, id);
  }

  private validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  get name() {
    return this.props.name;
  }

  get email() {
    return this.props.email;
  }

  get timezone() {
    return this.props.timezone;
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

  private set email(email: string) {
    if (!this.validateEmail(email)) {
      throw Error("Invalid email format");
    }
    this.props.email = email;
  }

  private set timezone(timezone: string) {
    this.props.timezone = timezone;
  }

  toJSON(): Required<{ id: string } & UserProps> {
    return {
      id: this.id,
      ...this.props
    } as Required<{ id: string } & UserProps>;
  }
}
