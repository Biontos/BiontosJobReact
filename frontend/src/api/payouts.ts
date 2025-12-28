import { api } from "./client";

export type Payout = {
  id: number;
  user_id: number | null;
  period_start: string | null;
  period_end: string | null;
  amount: number | null;
  status: string | null;
  created_at: string | null;
};

export type PayoutCreate = {
  user_id: number;
  period_start: string;
  period_end: string;
  amount: number;
  status?: string | null;
};

export type PayoutUpdate = Partial<PayoutCreate> & { status?: string | null };

export const PayoutsAPI = {
  list: () => api<Payout[]>("/api/payouts/"),
  get: (id: number) => api<Payout>(`/api/payouts/${id}`),
  create: (payload: PayoutCreate) =>
    api<Payout>("/api/payouts/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (id: number, payload: PayoutUpdate) =>
    api<Payout>(`/api/payouts/${id}` , {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  delete: (id: number) => api(`/api/payouts/${id}`, { method: "DELETE" }),
};
