import { api } from "./client";
import type { User } from "./auth";

export const UsersAPI = {
  list: () => api<User[]>("/api/users/"),
};
