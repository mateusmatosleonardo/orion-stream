import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { EnvConfigModule } from "@/shared/infrastructure/env-config/env-config.module";
import { JwtModule, JwtSignOptions } from "@nestjs/jwt";
import { EnvConfigService } from "@/shared/infrastructure/env-config/env-config.service";

@Module({
  imports: [
    EnvConfigModule,
    JwtModule.registerAsync({
      global: true,
      imports: [EnvConfigModule],
      useFactory: (configService: EnvConfigService) => ({
        secret: configService.getJwtSecret(),
        signOptions: {
          expiresIn:
            configService.getJwtExpiresIn() as JwtSignOptions["expiresIn"]
        }
      }),
      inject: [EnvConfigService]
    })
  ],
  providers: [AuthService],
  exports: [AuthService]
})
export class AuthModule {}
