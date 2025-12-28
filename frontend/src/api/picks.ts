import { api } from "./client";

export type Pick = {
  id: number;
  category_id: number | null;
  name: string | null;
  unit: string | null;
  created_at: string | null;
};

export type PickCreate = { category_id: number; name: string; unit?: string | null };
export type PickUpdate = Partial<PickCreate>;

export const PicksAPI = {
  list: () => api<Pick[]>("/api/picks/"),
  get: (id: number) => api<Pick>(`/api/picks/${id}`),
  create: (payload: PickCreate) =>
    api<Pick>("/api/picks/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (id: number, payload: PickUpdate) =>
    api<Pick>(`/api/picks/${id}` , {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  delete: (id: number) => api(`/api/picks/${id}`, { method: "DELETE" }),
};
