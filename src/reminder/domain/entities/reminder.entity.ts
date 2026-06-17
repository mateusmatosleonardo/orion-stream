import { Entity } from "@/shared/domain/entities/entity";

export enum ScheduleType {
  ONCE = "ONCE",
  DAILY = "DAILY"
}

export type ReminderProps = {
  user_id: string;
  title: string;
  description?: string | null;
  schedule_type: ScheduleType;
  time: Date;
  enabled: boolean;
  created_at?: Date;
  updated_at?: Date;
};

export class ReminderEntity extends Entity<ReminderProps> {
  constructor(props: ReminderProps, id?: string) {
    super(props, id);
  }

  get userId() {
    return this.props.user_id;
  }

  get title() {
    return this.props.title;
  }

  get description() {
    return this.props.description;
  }

  get scheduleType() {
    return this.props.schedule_type;
  }

  get time() {
    return this.props.time;
  }

  get enabled() {
    return this.props.enabled;
  }

  get createdAt() {
    return this.props.created_at;
  }

  get updatedAt() {
    return this.props.updated_at;
  }

  private set title(title: string) {
    this.props.title = title;
  }

  private set description(description: string | null | undefined) {
    this.props.description = description;
  }

  private set scheduleType(scheduleType: ScheduleType) {
    this.props.schedule_type = scheduleType;
  }

  private set time(time: Date) {
    this.props.time = time;
  }

  private set enabled(enabled: boolean) {
    this.props.enabled = enabled;
  }

  toJSON(): Required<{ id: string } & ReminderProps> {
    return {
      id: this.id,
      ...this.props
    } as Required<{ id: string } & ReminderProps>;
  }
}
