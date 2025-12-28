import { api } from "./client";

export type DetailedPayment = {
  id: number;
  user_id: number | null;
  shift_id: number | null;
  amount: number | null;
  payment_date: string | null;
  description: string | null;
  created_at: string | null;
};

export type DetailedPaymentCreate = {
  user_id: number;
  shift_id?: number | null;
  amount: number;
  payment_date?: string | null;
  description?: string | null;
};

export type DetailedPaymentUpdate = Partial<DetailedPaymentCreate>;

export const DetailedPaymentsAPI = {
  list: () => api<DetailedPayment[]>("/api/detailed-payments/"),
  get: (id: number) => api<DetailedPayment>(`/api/detailed-payments/${id}`),
  create: (payload: DetailedPaymentCreate) =>
    api<DetailedPayment>("/api/detailed-payments/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (id: number, payload: DetailedPaymentUpdate) =>
    api<DetailedPayment>(`/api/detailed-payments/${id}` , {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  delete: (id: number) => api(`/api/detailed-payments/${id}`, { method: "DELETE" }),
};
