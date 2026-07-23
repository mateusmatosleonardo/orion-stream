import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { AuthService } from "../auth.service";
import { UnauthorizedException } from "@/shared/application/errors/http-exceptions/unauthorized.exception";
import { Request } from "express";

export type AuthJwtPayload = {
  id: string;
  iat: number;
  exp: number;
};

export type AuthRequest = Request & {
  user?: AuthJwtPayload;
};

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthRequest>();
    const authorization = request.headers.authorization;

    if (!authorization) {
      throw new UnauthorizedException("Missing authorization header");
    }

    const [type, token] = authorization.split(" ");

    if (type !== "Bearer" || !token) {
      throw new UnauthorizedException("Invalid authorization header");
    }

    let payload: AuthJwtPayload;

    try {
      payload = (await this.authService.verifyJwt(
        token
      )) as AuthJwtPayload;
    } catch {
      throw new UnauthorizedException("Invalid or expired token");
    }

    const requestedUserId = request.params.id;

    if (requestedUserId && payload.id !== requestedUserId) {
      throw new UnauthorizedException("Unauthorized");
    }

    request.user = payload;

    return true;
  }
}
