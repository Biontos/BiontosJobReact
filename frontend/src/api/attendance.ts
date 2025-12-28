import { api } from "./client";

export type Attendance = {
  id: number;
  user_id: number | null;
  shift_id: number | null;
  status: string | null;
  check_in: string | null;
  check_out: string | null;
  created_at: string | null;
};

export type AttendanceCreate = {
  user_id: number;
  shift_id?: number | null;
  status?: string | null;
  check_in?: string | null;
  check_out?: string | null;
};

export type AttendanceUpdate = Partial<Omit<AttendanceCreate, "user_id">> & { status?: string | null };

export const AttendanceAPI = {
  list: () => api<Attendance[]>("/api/attendance/"),
  get: (id: number) => api<Attendance>(`/api/attendance/${id}`),
  create: (payload: AttendanceCreate) =>
    api<Attendance>("/api/attendance/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (id: number, payload: AttendanceUpdate) =>
    api<Attendance>(`/api/attendance/${id}` , {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  delete: (id: number) => api(`/api/attendance/${id}`, { method: "DELETE" }),
};
