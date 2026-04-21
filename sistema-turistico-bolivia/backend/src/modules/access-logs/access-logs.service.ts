import { Injectable } from '@nestjs/common';
import { AccessLog } from '../entities/access-log.entity';
import { v4 as uuid } from 'uuid';

const accessLogs: AccessLog[] = [];

@Injectable()
export class AccessLogsService {
  async createLog(
    userId: string,
    event: 'LOGIN' | 'LOGOUT' | 'CREATE' | 'UPDATE' | 'DELETE' | 'VIEW',
    ip: string,
    browser: string,
    userAgent?: string,
    module?: string,
    resource?: string,
  ): Promise<AccessLog> {
    const log = new AccessLog();
    log.id = uuid();
    log.userId = userId;
    log.event = event;
    log.ip = ip;
    log.browser = browser;
    log.userAgent = userAgent;
    log.module = module;
    log.resource = resource;
    log.createdAt = new Date();

    accessLogs.push(log);
    return log;
  }

  async recordLogout(logId: string): Promise<AccessLog | null> {
    const log = accessLogs.find((l) => l.id === logId);
    if (log) {
      log.logoutAt = new Date();
    }
    return log;
  }

  async findByUser(userId: string): Promise<AccessLog[]> {
    return accessLogs.filter((log) => log.userId === userId).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async findAll(limit = 100, offset = 0): Promise<{ logs: AccessLog[]; total: number }> {
    const sorted = [...accessLogs].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    return {
      logs: sorted.slice(offset, offset + limit),
      total: accessLogs.length,
    };
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<AccessLog[]> {
    return accessLogs.filter((log) => log.createdAt >= startDate && log.createdAt <= endDate);
  }

  async getStatistics(): Promise<{
    totalLogins: number;
    totalLogouts: number;
    activeUsers: number;
    averageSessionDuration: number;
    lastSevenDays: Record<string, number>;
  }> {
    const logins = accessLogs.filter((l) => l.event === 'LOGIN').length;
    const logouts = accessLogs.filter((l) => l.event === 'LOGOUT').length;

    const activeSessions = accessLogs.filter((l) => l.event === 'LOGIN' && !l.logoutAt);
    const activeUsers = new Set(activeSessions.map((l) => l.userId)).size;

    const completedSessions = accessLogs
      .filter((l) => l.event === 'LOGIN' && l.logoutAt)
      .map((l) => l.logoutAt.getTime() - l.createdAt.getTime())
      .filter((d) => d > 0);

    const averageSessionDuration =
      completedSessions.length > 0 ? completedSessions.reduce((a, b) => a + b, 0) / completedSessions.length : 0;

    const lastSevenDays: Record<string, number> = {};
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      lastSevenDays[dateStr] = accessLogs.filter(
        (l) => l.createdAt.toISOString().split('T')[0] === dateStr && l.event === 'LOGIN',
      ).length;
    }

    return {
      totalLogins: logins,
      totalLogouts: logouts,
      activeUsers,
      averageSessionDuration: Math.round(averageSessionDuration / 1000), // en segundos
      lastSevenDays,
    };
  }
}
