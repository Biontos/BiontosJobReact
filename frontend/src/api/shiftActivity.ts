import { api } from "./client";

export type ShiftActivity = {
  id: number;
  shift_id: number | null;
  user_id: number | null;
  action: string | null;
  timestamp: string | null;
};

export type ShiftActivityCreate = { shift_id: number; user_id: number; action: string };

export const ShiftActivityAPI = {
  list: () => api<ShiftActivity[]>("/api/shift-activity/"),
  create: (payload: ShiftActivityCreate) =>
    api<ShiftActivity>("/api/shift-activity/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
