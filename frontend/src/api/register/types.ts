export interface IRegisterRequest {
  name: string
  email: string
  password: string
}

export interface IRegisterResponse {
  status: 'success' | 'error';
  message: string;
  data?: {
    access_token: string;
    refresh_token?: string;
    user: {
      id: string | number;
      name: string;
      email: string;
      created_at?: string;
    };
    expires_in?: number;
  };
  error?: string;
  timestamp?: string;
  details?: Record<string, string>;
}