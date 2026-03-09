import type { RegisterCredentials, AuthResponse, User } from '../types/auth';

const API_BASE = '/api/register';

  // Регистрация с хешированием пароля (backend bcrypt)
  export const registerApi = {
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error during registration');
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
