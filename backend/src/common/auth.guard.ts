import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

// Reads the JWT from the `token` header (and also supports Authorization: Bearer)
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwt: JwtService) {}

  canActivate(ctx: ExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest();
    const bearer = req.headers.authorization?.replace('Bearer ', '');
    const token = req.headers.token || bearer;
    if (!token) return false;
    try {
      req.userId = this.jwt.verify(token).id;
      return true;
    } catch {
      return false;
    }
  }
}
