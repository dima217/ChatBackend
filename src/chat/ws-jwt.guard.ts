import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { WsException } from '@nestjs/websockets';

@Injectable()
export class WsJwtGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const client = context.switchToWs().getClient();
    const userId = (client as { userId?: string }).userId;
    if (!userId) {
      throw new WsException('Unauthorized');
    }
    return true;
  }
}
