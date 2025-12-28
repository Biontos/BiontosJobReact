import { api } from "./client";

export type Booking = {
  id: number;
  user_id: number | null;
  process_id: number | null;
  shift_date: string | null;
  start_time: string | null;
  end_time: string | null;
  status: string | null;
  created_at: string | null;
};

export type BookingCreate = {
  user_id: number;
  process_id: number;
  shift_date: string;
  start_time: string;
  end_time: string;
  status?: string | null;
};

export type BookingUpdate = Partial<BookingCreate> & { status?: string | null };

export const BookingsAPI = {
  list: () => api<Booking[]>("/api/bookings/"),
  get: (id: number) => api<Booking>(`/api/bookings/${id}`),
  create: (payload: BookingCreate) =>
    api<Booking>("/api/bookings/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  update: (id: number, payload: BookingUpdate) =>
    api<Booking>(`/api/bookings/${id}` , {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  delete: (id: number) => api(`/api/bookings/${id}`, { method: "DELETE" }),
};
