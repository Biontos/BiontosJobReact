import { api } from "./client";

export type PickCategory = {
  id: number;
  name: string;
  description: string | null;
};

export type PickCategoryCreate = { name: string; description?: string | null };
export type PickCategoryUpdate = Partial<PickCategoryCreate>;

export const PickCategoriesAPI = {
  list: () => api<PickCategory[]>("/api/pick-categories/"),
  get: (id: number) => api<PickCategory>(`/api/pick-categories/${id}`),
  create: (payload: PickCategoryCreate) =>
    api<PickCategory>("/api/pick-categories/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (id: number, payload: PickCategoryUpdate) =>
    api<PickCategory>(`/api/pick-categories/${id}` , {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  delete: (id: number) => api(`/api/pick-categories/${id}`, { method: "DELETE" }),
};
