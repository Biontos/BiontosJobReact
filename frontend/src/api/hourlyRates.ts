import { api } from "./client";

export type HourlyRate = {
  id: number;
  process_id: number | null;
  rate: number | null;
  effective_from: string | null;
  created_at: string | null;
};

export type HourlyRateCreate = { process_id: number; rate: number; effective_from?: string | null };
export type HourlyRateUpdate = Partial<HourlyRateCreate>;

export const HourlyRatesAPI = {
  list: () => api<HourlyRate[]>("/api/hourly-rates/"),
  get: (id: number) => api<HourlyRate>(`/api/hourly-rates/${id}`),
  create: (payload: HourlyRateCreate) =>
    api<HourlyRate>("/api/hourly-rates/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (id: number, payload: HourlyRateUpdate) =>
    api<HourlyRate>(`/api/hourly-rates/${id}` , {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  delete: (id: number) => api(`/api/hourly-rates/${id}`, { method: "DELETE" }),
};
