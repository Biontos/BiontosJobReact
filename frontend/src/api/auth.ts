import { api, clearToken, setToken } from "./client";

export type AuthResponse = { access_token: string };
export type User = { id: number; email: string; is_active?: boolean };

export async function register(email: string, password: string) {
  return api<User>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function login(email: string, password: string) {
  const data = await api<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  setToken(data.access_token);
  return data;
}

export function logout() {
  clearToken();
}

export function me() {
  return api<User>("/api/users/me", { method: "GET" });
}
