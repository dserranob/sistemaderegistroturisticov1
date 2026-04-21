import api from './api';

export interface LoginRequest {
  email: string;
  password: string;
  captchaToken: string;
}

export interface LoginResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
  };
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  captchaToken: string;
}

export interface PasswordStrengthResponse {
  strength: 'WEAK' | 'MEDIUM' | 'STRONG';
  score: number;
  feedback: string[];
}

export interface CaptchaResponse {
  token: string;
  challenge: string;
}

class AuthService {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>('/auth/login', credentials);
    if (response.access_token) {
      api.setToken(response.access_token);
      localStorage.setItem('user', JSON.stringify(response.user));
    }
    return response;
  }

  async register(data: RegisterRequest): Promise<any> {
    return api.post('/auth/register', data);
  }

  async checkPasswordStrength(password: string): Promise<PasswordStrengthResponse> {
    return api.post<PasswordStrengthResponse>('/auth/check-password-strength', { password });
  }

  async generateCaptcha(): Promise<CaptchaResponse> {
    return api.get<CaptchaResponse>('/auth/captcha');
  }

  async getProfile(): Promise<any> {
    return api.get('/auth/profile');
  }

  logout(): void {
    api.clearToken();
    localStorage.removeItem('user');
  }

  isAuthenticated(): boolean {
    return api.getToken() !== null;
  }

  getUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}

export default new AuthService();
