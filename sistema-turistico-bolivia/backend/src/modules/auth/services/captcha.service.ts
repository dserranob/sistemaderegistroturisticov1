import { Injectable } from '@nestjs/common';

// Servicio CAPTCHA simple (en producción usar reCAPTCHA v3 real)
@Injectable()
export class CaptchaService {
  private captchas: Map<string, { token: string; timestamp: number }> = new Map();
  private readonly EXPIRATION_TIME = 5 * 60 * 1000; // 5 minutos

  generateCaptcha(): { token: string; challenge: string } {
    const token = this.generateToken();
    const challenge = this.generateChallenge();

    this.captchas.set(token, {
      token,
      timestamp: Date.now(),
    });

    // Limpiar captchas expirados
    this.cleanExpiredCaptchas();

    return { token, challenge };
  }

  verifyCaptcha(token: string): boolean {
    const captcha = this.captchas.get(token);

    if (!captcha) {
      return false;
    }

    const isExpired = Date.now() - captcha.timestamp > this.EXPIRATION_TIME;

    if (isExpired) {
      this.captchas.delete(token);
      return false;
    }

    // Usar el token solo una vez
    this.captchas.delete(token);
    return true;
  }

  private generateToken(): string {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }

  private generateChallenge(): string {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    return `${num1} + ${num2} = ?`;
  }

  private cleanExpiredCaptchas(): void {
    const now = Date.now();
    for (const [token, captcha] of this.captchas.entries()) {
      if (now - captcha.timestamp > this.EXPIRATION_TIME) {
        this.captchas.delete(token);
      }
    }
  }
}
