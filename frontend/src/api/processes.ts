import { api } from "./client";

export type Process = {
  id: number;
  name: string;
  description?: string | null;
};

export const ProcessesAPI = {
  list: () => api<Process[]>("/api/processes/"),
  create: (body: { name: string; description?: string | null }) =>
    api<Process>("/api/processes/", { method: "POST", body: JSON.stringify(body) }),
  get: (id: number) => api<Process>(`/api/processes/${id}`),
  update: (id: number, body: { name?: string; description?: string | null }) =>
    api<Process>(`/api/processes/${id}` , { method: "PATCH", body: JSON.stringify(body) }),
  delete: (id: number) => api(`/api/processes/${id}`, { method: "DELETE" }),
};
