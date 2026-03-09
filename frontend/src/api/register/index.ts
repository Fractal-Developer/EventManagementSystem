import type { IRegisterRequest, IRegisterResponse } from "./types";
import  Endpoints  from "../endpoints";

export const register = async (params: IRegisterRequest): Promise<IRegisterResponse> => {
  const response = await fetch(Endpoints.REGISTER.REGISTER, {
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