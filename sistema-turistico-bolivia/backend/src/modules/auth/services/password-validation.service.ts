import { Injectable } from '@nestjs/common';

export interface PasswordStrength {
  strength: 'WEAK' | 'MEDIUM' | 'STRONG';
  score: number;
  feedback: string[];
}

@Injectable()
export class PasswordValidationService {
  validatePasswordStrength(password: string): PasswordStrength {
    const feedback: string[] = [];
    let score = 0;

    // Longitud
    if (password.length >= 8) {
      score++;
    } else {
      feedback.push('La contraseña debe tener al menos 8 caracteres');
    }

    if (password.length >= 12) {
      score++;
    }

    if (password.length >= 16) {
      score++;
    }

    // Mayúsculas
    if (/[A-Z]/.test(password)) {
      score++;
    } else {
      feedback.push('Incluya letras mayúsculas');
    }

    // Minúsculas
    if (/[a-z]/.test(password)) {
      score++;
    } else {
      feedback.push('Incluya letras minúsculas');
    }

    // Números
    if (/\d/.test(password)) {
      score++;
    } else {
      feedback.push('Incluya números');
    }

    // Caracteres especiales
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      score++;
    } else {
      feedback.push('Incluya caracteres especiales (!@#$%^&*)');
    }

    // Espacios en blanco (negativo)
    if (/\s/.test(password)) {
      score--;
      feedback.push('No use espacios en blanco');
    }

    // Patrones comunes débiles
    if (/(.)\1{2,}/.test(password)) {
      score--;
      feedback.push('Evite caracteres repetidos');
    }

    // Determinar fortaleza
    let strength: 'WEAK' | 'MEDIUM' | 'STRONG';
    if (score <= 3) {
      strength = 'WEAK';
    } else if (score <= 5) {
      strength = 'MEDIUM';
    } else {
      strength = 'STRONG';
    }

    return {
      strength,
      score: Math.max(0, Math.min(10, score)),
      feedback,
    };
  }
}
