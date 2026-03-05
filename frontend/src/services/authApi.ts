import type { LoginCredentials, RegisterCredentials, AuthResponse, User } from '../types/auth';

const API_BASE = '/api/auth';

export const authApi = {
  // Логин с JWT
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Неверные учетные данные');
    }

    return response.json();
  },

  // Регистрация с хешированием пароля (backend bcrypt)
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Ошибка регистрации');
    }

    return response.json();
  },

  // Проверка JWT токена
  verifyToken: async (token: string): Promise<User> => {
    const response = await fetch(`${API_BASE}/verify`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Токен недействителен');
    return response.json();
  },
};
