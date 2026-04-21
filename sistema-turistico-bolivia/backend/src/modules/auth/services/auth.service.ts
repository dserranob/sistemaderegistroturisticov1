import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { LoginDto, RegisterDto } from '../dtos/auth.dto';
import { PasswordValidationService, PasswordStrength } from './password-validation.service';
import { CaptchaService } from './captcha.service';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private passwordValidationService: PasswordValidationService,
    private captchaService: CaptchaService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    // Aquí iría la lógica de búsqueda en base de datos
    // Por ahora retornaremos un usuario de prueba
    const user = {
      id: '123',
      email: 'admin@bolivia-tours.com',
      password: await bcrypt.hash('Admin123!@', 10),
      firstName: 'Admin',
      lastName: 'System',
      role: 'ADMIN',
    };

    if (email === user.email) {
      const passwordMatch = await bcrypt.compare(password, user.password);
      if (passwordMatch) {
        const { password, ...result } = user;
        return result;
      }
    }
    return null;
  }

  async login(loginDto: LoginDto): Promise<{ access_token: string; user: any }> {
    // Validar CAPTCHA
    if (!this.captchaService.verifyCaptcha(loginDto.captchaToken)) {
      throw new BadRequestException('CAPTCHA inválido o expirado');
    }

    const user = await this.validateUser(loginDto.email, loginDto.password);

    if (!user) {
      throw new UnauthorizedException('Email o contraseña incorrectos');
    }

    const payload = { sub: user.id, email: user.email, role: user.role };
    const access_token = this.jwtService.sign(payload);

    return {
      access_token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    };
  }

  async register(registerDto: RegisterDto): Promise<any> {
    // Validar CAPTCHA
    if (!this.captchaService.verifyCaptcha(registerDto.captchaToken)) {
      throw new BadRequestException('CAPTCHA inválido o expirado');
    }

    // Validar fortaleza de contraseña
    const passwordStrength = this.passwordValidationService.validatePasswordStrength(registerDto.password);

    if (passwordStrength.strength === 'WEAK') {
      throw new BadRequestException({
        message: 'Contraseña muy débil',
        strength: passwordStrength.strength,
        feedback: passwordStrength.feedback,
      });
    }

    // Aquí iría la lógica de guardar en base de datos
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    return {
      message: 'Usuario registrado exitosamente',
      user: {
        email: registerDto.email,
        firstName: registerDto.firstName,
        lastName: registerDto.lastName,
      },
    };
  }

  validatePasswordStrength(password: string): PasswordStrength {
    return this.passwordValidationService.validatePasswordStrength(password);
  }

  generateCaptcha(): { token: string; challenge: string } {
    return this.captchaService.generateCaptcha();
  }
}
