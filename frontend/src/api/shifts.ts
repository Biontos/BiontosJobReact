import { api } from "./client";

export type Shift = {
  id: number;
  process_id: number | null;
  shift_date: string | null;
  start_time: string | null;
  end_time: string | null;
  capacity: number | null;
};

export type ShiftCreate = {
  process_id: number;
  shift_date: string;
  start_time: string;
  end_time: string;
  capacity?: number | null;
};

export type ShiftUpdate = Partial<ShiftCreate>;

export const ShiftsAPI = {
  list: () => api<Shift[]>("/api/shifts/"),
  get: (id: number) => api<Shift>(`/api/shifts/${id}`),
  create: (body: ShiftCreate) => api<Shift>("/api/shifts/", { method: "POST", body: JSON.stringify(body) }),
  update: (id: number, body: ShiftUpdate) =>
    api<Shift>(`/api/shifts/${id}` , { method: "PATCH", body: JSON.stringify(body) }),
  delete: (id: number) => api(`/api/shifts/${id}`, { method: "DELETE" }),
};
