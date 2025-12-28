import { api } from "./client";

export type Shift = {
  id: number;
  name: string;
  // если у тебя в схеме другие поля — скажешь/покажешь и подгоню
  starts_at?: string | null;
  ends_at?: string | null;
};

export const ShiftsAPI = {
  list: () => api<Shift[]>("/api/shifts/"),
  create: (body: { name: string; starts_at?: string | null; ends_at?: string | null }) =>
    api<Shift>("/api/shifts/", { method: "POST", body: JSON.stringify(body) }),
};
