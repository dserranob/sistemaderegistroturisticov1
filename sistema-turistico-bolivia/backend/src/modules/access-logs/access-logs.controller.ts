import { Controller, Get, Post, Body, UseGuards, Query, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AccessLogsService } from './access-logs.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Request } from 'express';

@ApiTags('Access Logs')
@Controller('access-logs')
export class AccessLogsController {
  constructor(private accessLogsService: AccessLogsService) {}

  @Post('log-event')
  @ApiOperation({ summary: 'Registrar evento de acceso' })
  async logEvent(
    @Body()
    body: {
      userId: string;
      event: 'LOGIN' | 'LOGOUT' | 'CREATE' | 'UPDATE' | 'DELETE' | 'VIEW';
      module?: string;
      resource?: string;
    },
    @Req() req: Request,
  ) {
    const ip = (req.ip || req.socket.remoteAddress || 'UNKNOWN').toString();
    const userAgent = req.get('user-agent') || 'UNKNOWN';
    const browser = this.extractBrowserInfo(userAgent);

    return this.accessLogsService.createLog(body.userId, body.event, ip, browser, userAgent, body.module, body.resource);
  }

  @Get('user/:userId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener logs de acceso de un usuario' })
  async findByUser(@Req() req: Request) {
    const userId = (req.user as any).userId;
    return this.accessLogsService.findByUser(userId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Listar todos los logs de acceso' })
  async findAll(@Query('limit') limit = 100, @Query('offset') offset = 0) {
    return this.accessLogsService.findAll(parseInt(limit as string), parseInt(offset as string));
  }

  @Get('statistics')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener estadísticas de acceso' })
  async getStatistics() {
    return this.accessLogsService.getStatistics();
  }

  private extractBrowserInfo(userAgent: string): string {
    if (userAgent.includes('Chrome')) return 'Chrome';
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Safari')) return 'Safari';
    if (userAgent.includes('Edge')) return 'Edge';
    if (userAgent.includes('Opera')) return 'Opera';
    return 'Unknown';
  }
}
