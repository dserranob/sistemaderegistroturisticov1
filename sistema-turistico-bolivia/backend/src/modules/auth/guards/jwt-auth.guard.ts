import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}

@Injectable()
export class RolesGuard {
  constructor() {}

  canActivate(context: any): boolean {
    // Por ahora permitir todo, en producción validar roles
    return true;
  }
}
