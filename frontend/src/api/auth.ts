import { api, clearToken, setToken } from "./client";

export type AuthResponse = { access_token: string };
export type User = {
  id: number;
  full_name?: string | null;
  email: string;
  role?: string | null;
  rating?: number | null;
};

export async function register(
  full_name: string,
  email: string,
  password: string,
  role: string = "worker",
) {
  return api<User>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ full_name, email, password, role }),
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
  return api<User>("/api/auth/me", { method: "GET" });
}
