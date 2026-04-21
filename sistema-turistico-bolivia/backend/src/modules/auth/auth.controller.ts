import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './services/auth.service';
import { LoginDto, RegisterDto, VerifyPasswordStrengthDto } from './dtos/auth.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Login de usuario' })
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('register')
  @ApiOperation({ summary: 'Registro de nuevo usuario' })
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('check-password-strength')
  @ApiOperation({ summary: 'Verificar fortaleza de contraseña' })
  async checkPasswordStrength(@Body() dto: VerifyPasswordStrengthDto) {
    const strength = this.authService.validatePasswordStrength(dto.password);
    return strength;
  }

  @Get('captcha')
  @ApiOperation({ summary: 'Generar CAPTCHA' })
  async generateCaptcha() {
    return this.authService.generateCaptcha();
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener perfil del usuario' })
  async getProfile(@Req() req: any) {
    return req.user;
  }
}
