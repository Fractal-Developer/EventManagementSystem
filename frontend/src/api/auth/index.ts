import type { ILoginResponse, ILoginRequest } from "./types";
import  Endpoints  from "../endpoints";

export const login = async (params: ILoginRequest): Promise<ILoginResponse> => {
  const response = await fetch(Endpoints.AUTH.LOGIN, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(params),
    credentials: 'include' // для cookies/JWT если нужно
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP ${response.status}`);
  }

  return response.json();
}

export const refreshToken = async (): Promise<ILoginResponse> => {
  const response = await fetch(Endpoints.AUTH.REFRESH, {
    method: 'GET',
    credentials: 'include'
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP ${response.status}`);
  }

  return response.json();
}

export const logout = async (): Promise<void> => {
  const response = await fetch(Endpoints.AUTH.LOGOUT, {
    method: 'GET',
    credentials: 'include'
  });

  if (!response.ok) {
    console.warn('Logout failed:', response.status);
    // logout обычно fire-and-forget
  }
}

export const getProfile = async (): Promise<string> => {
  const response = await fetch(Endpoints.AUTH.PROFILE, {
    method: 'GET',
    credentials: 'include'
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP ${response.status}`);
  }

  return response.text(); // или response.json() если возвращает объект
}
