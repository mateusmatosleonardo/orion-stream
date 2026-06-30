import { Injectable } from "@nestjs/common";
import { EnvConfig } from "./env-config.interface";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class EnvConfigService implements EnvConfig {
  constructor(private configService: ConfigService) {}

  getPort(): number {
    return Number(this.configService.get<number>("PORT"));
  }

  getNodeEnv(): string {
    return this.configService.get<string>("NODE_ENV") as string;
  }

  getDatabaseUrl(): string {
    return this.configService.get<string>("DATABASE_URL") as string;
  }

  getJwtSecret(): string {
    return this.configService.get<string>("JWT_SECRET") as string;
  }

  getJwtExpiresIn(): string {
    return this.configService.get<string>("JWT_EXPIRES_IN") as string;
  }
}
