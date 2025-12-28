import { api } from "./client";

export type BonusPenalty = {
  id: number;
  user_id: number | null;
  kind: string | null;
  amount: number | null;
  reason: string | null;
  created_at: string | null;
};

export type BonusPenaltyCreate = { user_id: number; kind: string; amount: number; reason?: string | null };

export const BonusPenaltyAPI = {
  list: () => api<BonusPenalty[]>("/api/bonus-penalty/"),
  create: (payload: BonusPenaltyCreate) =>
    api<BonusPenalty>("/api/bonus-penalty/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  delete: (id: number) => api(`/api/bonus-penalty/${id}`, { method: "DELETE" }),
};
