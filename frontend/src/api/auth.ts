
import { apiFetch } from "@/shared/api/http";

export type RegisterPayload = { email: string; password: string };
export type LoginPayload = { email: string; password: string };

export type TokenResponse = { access_token: string; token_type?: string };
export type UserMe = { id: number; email: string; is_admin?: boolean };

export const authApi = {
  register: (payload: RegisterPayload) =>
    apiFetch<UserMe>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  login: async (payload: LoginPayload) => {
    const data = await apiFetch<TokenResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    localStorage.setItem("access_token", data.access_token);
    return data;
  },

  me: () => {
    const token = localStorage.getItem("access_token");
    return apiFetch<UserMe>("/api/users/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
  },
};
