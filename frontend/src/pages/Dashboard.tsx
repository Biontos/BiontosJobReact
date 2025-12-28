import { useEffect, useState, type ReactNode } from "react";
import { logout, type User } from "../api/auth";
import { ProcessesAPI, type Process } from "../api/processes";
import { ShiftsAPI, type Shift } from "../api/shifts";
import { BookingsAPI, type Booking } from "../api/bookings";
import { PickCategoriesAPI, type PickCategory } from "../api/pickCategories";
import { PicksAPI, type Pick } from "../api/picks";
import { HourlyRatesAPI, type HourlyRate } from "../api/hourlyRates";
import { PayoutsAPI, type Payout } from "../api/payouts";
import { DetailedPaymentsAPI, type DetailedPayment } from "../api/detailedPayments";
import { BonusPenaltyAPI, type BonusPenalty } from "../api/bonusPenalty";
import { AttendanceAPI, type Attendance } from "../api/attendance";
import { ShiftActivityAPI, type ShiftActivity } from "../api/shiftActivity";
import { UsersAPI } from "../api/users";

export default function Dashboard({ user, onLogout }: { user: User | null; onLogout: () => void }) {
  const [users, setUsers] = useState<User[]>([]);
  const [processes, setProcesses] = useState<Process[]>([]);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [categories, setCategories] = useState<PickCategory[]>([]);
  const [picks, setPicks] = useState<Pick[]>([]);
  const [rates, setRates] = useState<HourlyRate[]>([]);
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [detailedPayments, setDetailedPayments] = useState<DetailedPayment[]>([]);
  const [bonusPenalty, setBonusPenalty] = useState<BonusPenalty[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [activity, setActivity] = useState<ShiftActivity[]>([]);

  const totalPayouts = payouts.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  const netBonusPenalty = bonusPenalty.reduce((sum, bp) => sum + (bp.kind === "penalty" ? -1 : 1) * (Number(bp.amount) || 0), 0);
  const attendanceRate = attendance.length
    ? Math.round((attendance.filter((a) => a.status === "present").length / attendance.length) * 100)
    : 0;

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  async function loadAll() {
    setErr("");
    setLoading(true);
    try {
      const results = await Promise.allSettled([
        UsersAPI.list(),
        ProcessesAPI.list(),
        ShiftsAPI.list(),
        BookingsAPI.list(),
        PickCategoriesAPI.list(),
        PicksAPI.list(),
        HourlyRatesAPI.list(),
        PayoutsAPI.list(),
        DetailedPaymentsAPI.list(),
        BonusPenaltyAPI.list(),
        AttendanceAPI.list(),
        ShiftActivityAPI.list(),
      ]);

      const failed: string[] = [];
      const pick = <T,>(idx: number, fallback: T) => {
        const r = results[idx];
        if (r.status === "fulfilled") return r.value as T;
        failed.push(String((r as PromiseRejectedResult).reason || ""));
        return fallback;
      };

      setUsers(pick<User[]>(0, []));
      setProcesses(pick<Process[]>(1, []));
      setShifts(pick<Shift[]>(2, []));
      setBookings(pick<Booking[]>(3, []));
      setCategories(pick<PickCategory[]>(4, []));
      setPicks(pick<Pick[]>(5, []));
      setRates(pick<HourlyRate[]>(6, []));
      setPayouts(pick<Payout[]>(7, []));
      setDetailedPayments(pick<DetailedPayment[]>(8, []));
      setBonusPenalty(pick<BonusPenalty[]>(9, []));
      setAttendance(pick<Attendance[]>(10, []));
      setActivity(pick<ShiftActivity[]>(11, []));

      setLastUpdated(new Date().toLocaleTimeString());

      if (failed.length) {
        setErr(`Часть данных не загрузилась: ${failed.join("; ")}`);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  const cards = [
    { label: "Пользователей", value: users.length },
    { label: "Процессов", value: processes.length },
    { label: "Смен", value: shifts.length },
    { label: "Бронирований", value: bookings.length },
    { label: "Выплаты, ₽", value: formatCurrency(totalPayouts) },
    { label: "Бонусы/штрафы, ₽", value: formatCurrency(netBonusPenalty), accent: netBonusPenalty < 0 ? "#f97316" : "#22c55e" },
    { label: "Посещаемость", value: `${attendanceRate}%` },
  ];

  return (
    <div className="app-shell" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <header className="card" style={{ padding: 18, borderRadius: 16, position: "relative", overflow: "hidden" }}>
        <div className="fade-grid" />
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", color: "#cbd5e1" }}>
              <span className="pill">Синхронизировано с бэкендом</span>
              {lastUpdated && <span style={{ fontSize: 12 }}>Обновлено в {lastUpdated}</span>}
            </div>
            <h1 style={{ margin: 0, fontSize: 32 }}>
              <span className="text-gradient">Панель управления</span>
            </h1>
            <p style={{ margin: 0, color: "#cbd5e1", maxWidth: 720 }}>
              Полный фронт ко всем ручкам FastAPI: процессы, смены, бронирования, выплаты, посещаемость, бонусы и др.
              Теперь с быстрым поиском, метриками и улучшенной надёжностью загрузки.
            </p>
            {user && (
              <div style={{ display: "flex", gap: 10, alignItems: "center", color: "#cbd5e1" }}>
                <div className="avatar" aria-hidden>
                  {(user.full_name || user.email).slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{user.full_name || user.email}</div>
                  <div style={{ fontSize: 13, color: "#94a3b8" }}>{user.role || "роль не задана"}</div>
                </div>
              </div>
            )}
          </div>
          <div style={{ display: "grid", gap: 8, minWidth: 220 }}>
            <button
              onClick={loadAll}
              className="card glow-ring"
              style={{ padding: "10px 14px", borderRadius: 12, cursor: "pointer", fontWeight: 600 }}
            >
              Обновить данные
            </button>
            <button
              onClick={() => {
                logout();
                onLogout();
              }}
              className="card"
              style={{
                padding: "10px 14px",
                borderRadius: 12,
                cursor: "pointer",
                fontWeight: 600,
                background: "rgba(248,113,113,0.1)",
                border: "1px solid rgba(248,113,113,0.25)",
                color: "#fecdd3",
              }}
            >
              Выйти
            </button>
          </div>
        </div>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
        {cards.map((card) => (
          <StatCard key={card.label} label={card.label} value={card.value} />
        ))}
        <StatCard label="API статус" value={loading ? "Загрузка…" : "Онлайн"} accent={loading ? "#38bdf8" : "#22c55e"} />
      </div>

      {err && (
        <div style={{ padding: 14, borderRadius: 12, background: "rgba(248,113,113,0.12)", color: "#fecaca" }}>
          {err}
        </div>
      )}

      {loading ? (
        <div className="card" style={{ padding: 20 }}>
          <div className="fade-grid" />
          <p style={{ margin: 0 }}>Загружаем данные…</p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 18 }}>
          <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))" }}>
            <ResourceSection
              title="Пользователи"
              caption="GET /api/users (требует роль admin)"
              fields={[]}
              items={users}
              onCreate={undefined}
              searchKeys={["full_name", "email", "role"]}
              searchPlaceholder="ФИО, email или роль"
              renderItem={(u) => (
                <>
                  <strong>{u.full_name || u.email}</strong> • {u.email}
                  <div style={{ color: "#94a3b8", marginTop: 4 }}>Роль: {u.role || "не указана"}</div>
                </>
              )}
            />
            <ResourceSection
              title="Процессы"
              caption="CRUD /api/processes"
              fields={[
                { name: "name", label: "Название", placeholder: "Сборка", required: true },
                { name: "description", label: "Описание", placeholder: "Коротко о процессе" },
              ]}
              items={processes}
              searchKeys={["name", "description"]}
              searchPlaceholder="Название или описание"
              onCreate={async (payload) => {
                await ProcessesAPI.create(payload);
                await loadAll();
              }}
              onUpdate={async (id, payload) => {
                await ProcessesAPI.update(id, payload);
                await loadAll();
              }}
              onDelete={async (id) => {
                await ProcessesAPI.delete(id);
                await loadAll();
              }}
              renderItem={(p) => (
                <>
                  <strong>{p.name}</strong>
                  {p.description && <div style={{ color: "#94a3b8" }}>{p.description}</div>}
                </>
              )}
            />
            <ResourceSection
              title="Смены"
              caption="CRUD /api/shifts — привяжите к процессу"
              fields={[
                { name: "process_id", label: "Process ID", type: "number", placeholder: "1", required: true },
                { name: "shift_date", label: "Дата", type: "date", required: true },
                { name: "start_time", label: "Начало", type: "time", required: true },
                { name: "end_time", label: "Конец", type: "time", required: true },
                { name: "capacity", label: "Вместимость", type: "number", placeholder: "10" },
              ]}
              items={shifts}
              searchKeys={["process_id", "shift_date", "start_time", "end_time"]}
              searchPlaceholder="Дата, процесс или время"
              onCreate={async (payload) => {
                await ShiftsAPI.create(payload);
                await loadAll();
              }}
              onUpdate={async (id, payload) => {
                await ShiftsAPI.update(id, payload);
                await loadAll();
              }}
              onDelete={async (id) => {
                await ShiftsAPI.delete(id);
                await loadAll();
              }}
              renderItem={(s) => (
                <>
                  <strong>Процесс #{s.process_id}</strong> — {s.shift_date}
                  <div style={{ color: "#94a3b8", marginTop: 4 }}>
                    {s.start_time} → {s.end_time} · вместимость {s.capacity ?? "—"}
                  </div>
                </>
              )}
            />
            <ResourceSection
              title="Бронирования"
              caption="CRUD /api/bookings"
              fields={[
                { name: "user_id", label: "User ID", type: "number", required: true },
                { name: "process_id", label: "Process ID", type: "number", required: true },
                { name: "shift_date", label: "Дата смены", type: "date", required: true },
                { name: "start_time", label: "Начало", type: "time", required: true },
                { name: "end_time", label: "Конец", type: "time", required: true },
                { name: "status", label: "Статус", placeholder: "pending/approved" },
              ]}
              items={bookings}
              searchKeys={["id", "user_id", "process_id", "status", "shift_date"]}
              searchPlaceholder="Статус, дата или ID"
              onCreate={async (payload) => {
                await BookingsAPI.create(payload);
                await loadAll();
              }}
              onUpdate={async (id, payload) => {
                await BookingsAPI.update(id, payload);
                await loadAll();
              }}
              onDelete={async (id) => {
                await BookingsAPI.delete(id);
                await loadAll();
              }}
              renderItem={(b) => (
                <>
                  <strong>#{b.id}</strong> · user {b.user_id} · process {b.process_id}
                  <div style={{ color: "#94a3b8", marginTop: 4 }}>
                    {b.shift_date} {b.start_time} → {b.end_time} · {b.status}
                  </div>
                </>
              )}
            />
            <ResourceSection
              title="Категории сборки"
              caption="CRUD /api/pick-categories"
              fields={[
                { name: "name", label: "Название", required: true },
                { name: "description", label: "Описание" },
              ]}
              items={categories}
              searchKeys={["name", "description"]}
              searchPlaceholder="Название категории"
              onCreate={async (payload) => {
                await PickCategoriesAPI.create(payload);
                await loadAll();
              }}
              onUpdate={async (id, payload) => {
                await PickCategoriesAPI.update(id, payload);
                await loadAll();
              }}
              onDelete={async (id) => {
                await PickCategoriesAPI.delete(id);
                await loadAll();
              }}
              renderItem={(c) => (
                <>
                  <strong>{c.name}</strong>
                  {c.description && <div style={{ color: "#94a3b8" }}>{c.description}</div>}
                </>
              )}
            />
            <ResourceSection
              title="Номенклатура (picks)"
              caption="CRUD /api/picks"
              fields={[
                { name: "category_id", label: "Category ID", type: "number", required: true },
                { name: "name", label: "Название", required: true },
                { name: "unit", label: "Единица", placeholder: "шт/кг" },
              ]}
              items={picks}
              searchKeys={["name", "category_id", "unit"]}
              searchPlaceholder="Название или категория"
              onCreate={async (payload) => {
                await PicksAPI.create(payload);
                await loadAll();
              }}
              onUpdate={async (id, payload) => {
                await PicksAPI.update(id, payload);
                await loadAll();
              }}
              onDelete={async (id) => {
                await PicksAPI.delete(id);
                await loadAll();
              }}
              renderItem={(p) => (
                <>
                  <strong>{p.name}</strong> · категория {p.category_id}
                  {p.unit && <div style={{ color: "#94a3b8" }}>{p.unit}</div>}
                </>
              )}
            />
            <ResourceSection
              title="Часовые ставки"
              caption="CRUD /api/hourly-rates"
              fields={[
                { name: "process_id", label: "Process ID", type: "number", required: true },
                { name: "rate", label: "Ставка", type: "number", required: true },
                { name: "effective_from", label: "Действует с", type: "date" },
              ]}
              items={rates}
              searchKeys={["process_id", "rate", "effective_from"]}
              searchPlaceholder="Процесс, ставка или дата"
              onCreate={async (payload) => {
                await HourlyRatesAPI.create(payload);
                await loadAll();
              }}
              onUpdate={async (id, payload) => {
                await HourlyRatesAPI.update(id, payload);
                await loadAll();
              }}
              onDelete={async (id) => {
                await HourlyRatesAPI.delete(id);
                await loadAll();
              }}
              renderItem={(r) => (
                <>
                  <strong>{r.rate} ₽/ч</strong> для процесса {r.process_id}
                  {r.effective_from && <div style={{ color: "#94a3b8" }}>с {r.effective_from}</div>}
                </>
              )}
            />
            <ResourceSection
              title="Выплаты"
              caption="CRUD /api/payouts"
              fields={[
                { name: "user_id", label: "User ID", type: "number", required: true },
                { name: "period_start", label: "Период с", type: "date", required: true },
                { name: "period_end", label: "Период по", type: "date", required: true },
                { name: "amount", label: "Сумма", type: "number", required: true },
                { name: "status", label: "Статус", placeholder: "created/paid" },
              ]}
              items={payouts}
              searchKeys={["user_id", "status", "period_start", "period_end"]}
              searchPlaceholder="Период, статус или пользователь"
              onCreate={async (payload) => {
                await PayoutsAPI.create(payload);
                await loadAll();
              }}
              onUpdate={async (id, payload) => {
                await PayoutsAPI.update(id, payload);
                await loadAll();
              }}
              onDelete={async (id) => {
                await PayoutsAPI.delete(id);
                await loadAll();
              }}
              renderItem={(p) => (
                <>
                  <strong>{p.amount} ₽</strong> · user {p.user_id}
                  <div style={{ color: "#94a3b8", marginTop: 4 }}>
                    {p.period_start} → {p.period_end} · {p.status}
                  </div>
                </>
              )}
            />
            <ResourceSection
              title="Детальные платежи"
              caption="CRUD /api/detailed-payments"
              fields={[
                { name: "user_id", label: "User ID", type: "number", required: true },
                { name: "shift_id", label: "Shift ID", type: "number", placeholder: "опционально" },
                { name: "amount", label: "Сумма", type: "number", required: true },
                { name: "payment_date", label: "Дата платежа", type: "date" },
                { name: "description", label: "Описание" },
              ]}
              items={detailedPayments}
              searchKeys={["user_id", "shift_id", "payment_date", "description"]}
              searchPlaceholder="Описание, дата или пользователь"
              onCreate={async (payload) => {
                await DetailedPaymentsAPI.create(payload);
                await loadAll();
              }}
              onUpdate={async (id, payload) => {
                await DetailedPaymentsAPI.update(id, payload);
                await loadAll();
              }}
              onDelete={async (id) => {
                await DetailedPaymentsAPI.delete(id);
                await loadAll();
              }}
              renderItem={(p) => (
                <>
                  <strong>{p.amount} ₽</strong> · user {p.user_id}
                  <div style={{ color: "#94a3b8", marginTop: 4 }}>
                    shift {p.shift_id ?? "—"} · {p.payment_date || "дата не указана"}
                  </div>
                  {p.description && <div style={{ color: "#94a3b8" }}>{p.description}</div>}
                </>
              )}
            />
            <ResourceSection
              title="Бонусы/штрафы"
              caption="POST/DELETE /api/bonus-penalty"
              fields={[
                { name: "user_id", label: "User ID", type: "number", required: true },
                { name: "kind", label: "Тип", placeholder: "bonus или penalty", required: true },
                { name: "amount", label: "Сумма", type: "number", required: true },
                { name: "reason", label: "Причина" },
              ]}
              items={bonusPenalty}
              searchKeys={["user_id", "kind", "reason"]}
              searchPlaceholder="Тип, причина или пользователь"
              onCreate={async (payload) => {
                await BonusPenaltyAPI.create(payload);
                await loadAll();
              }}
              onDelete={async (id) => {
                await BonusPenaltyAPI.delete(id);
                await loadAll();
              }}
              renderItem={(bp) => (
                <>
                  <strong>{bp.kind}</strong> · {bp.amount} ₽ · user {bp.user_id}
                  {bp.reason && <div style={{ color: "#94a3b8" }}>{bp.reason}</div>}
                </>
              )}
            />
            <ResourceSection
              title="Посещаемость"
              caption="CRUD /api/attendance"
              fields={[
                { name: "user_id", label: "User ID", type: "number", required: true },
                { name: "shift_id", label: "Shift ID", type: "number", placeholder: "опционально" },
                { name: "status", label: "Статус", placeholder: "present/absent" },
                { name: "check_in", label: "Check-in (ISO)", placeholder: "2024-01-01T09:00:00" },
                { name: "check_out", label: "Check-out (ISO)", placeholder: "2024-01-01T18:00:00" },
              ]}
              items={attendance}
              searchKeys={["user_id", "shift_id", "status"]}
              searchPlaceholder="Статус или пользователь"
              onCreate={async (payload) => {
                await AttendanceAPI.create(payload);
                await loadAll();
              }}
              onUpdate={async (id, payload) => {
                await AttendanceAPI.update(id, payload);
                await loadAll();
              }}
              onDelete={async (id) => {
                await AttendanceAPI.delete(id);
                await loadAll();
              }}
              renderItem={(a) => (
                <>
                  <strong>user {a.user_id}</strong> · shift {a.shift_id ?? "—"}
                  <div style={{ color: "#94a3b8", marginTop: 4 }}>
                    {a.status} · {a.check_in || "—"} → {a.check_out || "—"}
                  </div>
                </>
              )}
            />
            <ResourceSection
              title="Активность смен"
              caption="POST /api/shift-activity"
              fields={[
                { name: "shift_id", label: "Shift ID", type: "number", required: true },
                { name: "user_id", label: "User ID", type: "number", required: true },
                { name: "action", label: "Действие", placeholder: "started/completed", required: true },
              ]}
              items={activity}
              searchKeys={["shift_id", "user_id", "action"]}
              searchPlaceholder="Действие или ID"
              onCreate={async (payload) => {
                await ShiftActivityAPI.create(payload);
                await loadAll();
              }}
              renderItem={(a) => (
                <>
                  <strong>{a.action}</strong> · shift {a.shift_id} · user {a.user_id}
                  {a.timestamp && <div style={{ color: "#94a3b8" }}>{a.timestamp}</div>}
                </>
              )}
            />
          </div>
        </div>
      )}
    </div>
  );
}

type FieldSpec = {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  type?: "text" | "number" | "date" | "time";
};

type ResourceSectionProps<T extends { id?: number }> = {
  title: string;
  caption: string;
  fields: FieldSpec[];
  items: T[];
  onCreate?: (payload: any) => Promise<any>;
  onUpdate?: (id: number, payload: any) => Promise<any>;
  onDelete?: (id: number) => Promise<any>;
  renderItem?: (item: T) => ReactNode;
  searchKeys?: (keyof T | string)[];
  searchPlaceholder?: string;
};

function ResourceSection<T extends { id?: number }>(props: ResourceSectionProps<T>) {
  const { title, caption, fields, items, onCreate, onUpdate, onDelete, renderItem, searchKeys, searchPlaceholder } = props;
  const [form, setForm] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const filteredItems = searchKeys && search.trim().length
    ? items.filter((item: any) => {
        const needle = search.trim().toLowerCase();
        return searchKeys.some((key) => String(item[key as keyof T] ?? "").toLowerCase().includes(needle));
      })
    : items;

  function setField(name: string, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function submit() {
    if (!onCreate && !onUpdate) return;
    setBusy(true);
    setMessage("");
    try {
      const payload: Record<string, any> = {};
      fields.forEach((f) => {
        const v = form[f.name];
        if (v !== undefined && v !== "") {
          payload[f.name] = f.type === "number" ? Number(v) : v;
        }
      });

      if (editingId && onUpdate) {
        await onUpdate(editingId, payload);
        setMessage("Обновлено");
      } else if (onCreate) {
        await onCreate(payload);
        setMessage("Создано");
      }
      setForm({});
      setEditingId(null);
    } catch (e: any) {
      setMessage(e?.message || String(e));
    } finally {
      setBusy(false);
    }
  }

  function startEdit(item: any) {
    setEditingId(item.id ?? null);
    const snapshot: Record<string, string> = {};
    fields.forEach((f) => {
      const val = (item as any)[f.name];
      if (val !== undefined && val !== null) snapshot[f.name] = String(val);
    });
    setForm(snapshot);
  }

  return (
    <section className="card glow-ring" style={{ padding: 18, position: "relative" }}>
      <div className="fade-grid" />
      <div style={{ display: "flex", gap: 12, alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap" }}>
        <SectionHeader title={title} caption={caption} />
        {searchKeys && (
          <div style={{ display: "grid", gap: 6, minWidth: 240, flex: "0 0 280px" }}>
            <label style={{ fontSize: 13, color: "#cbd5e1" }}>Быстрый поиск</label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder || "Фильтр по данным"}
              className="card"
              style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}
            />
            {search.trim().length > 0 && (
              <div style={{ display: "flex", gap: 8, alignItems: "center", color: "#cbd5e1" }}>
                <span style={{ fontSize: 12 }}>Найдено: {filteredItems.length}</span>
                <button
                  onClick={() => setSearch("")}
                  className="card"
                  style={{ padding: "6px 8px", borderRadius: 10, cursor: "pointer" }}
                  disabled={busy}
                >
                  Сбросить
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {message && (
        <div
          style={{
            marginTop: 10,
            padding: 10,
            borderRadius: 10,
            background: message === "Создано" || message === "Обновлено" ? "rgba(34,197,94,0.12)" : "rgba(248,113,113,0.12)",
            color: message === "Создано" || message === "Обновлено" ? "#bbf7d0" : "#fecaca",
          }}
        >
          {message}
        </div>
      )}

      {fields.length > 0 && (
        <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
          {fields.map((f) => (
            <label key={f.name} style={{ display: "grid", gap: 6 }}>
              <span style={{ fontSize: 13, color: "#cbd5e1" }}>
                {f.label}
                {f.required ? " *" : ""}
              </span>
              <input
                value={form[f.name] ?? ""}
                onChange={(e) => setField(f.name, e.target.value)}
                placeholder={f.placeholder}
                className="card"
                type={f.type || "text"}
                style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}
              />
            </label>
          ))}

          <div style={{ display: "flex", gap: 8 }}>
            {editingId && onUpdate && (
              <button
                onClick={() => {
                  setEditingId(null);
                  setForm({});
                }}
                className="card"
                style={{ padding: "10px 12px", borderRadius: 12, cursor: "pointer" }}
                disabled={busy}
              >
                Очистить
              </button>
            )}
            {(onCreate || onUpdate) && (
              <button
                onClick={submit}
                disabled={busy || (fields.some((f) => f.required) && fields.some((f) => f.required && !(form[f.name]?.length)))}
                className="glow-ring"
                style={{
                  flex: 1,
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: "linear-gradient(120deg, #a855f7, #2563eb)",
                  color: "#f8fafc",
                  fontWeight: 600,
                  cursor: "pointer",
                  opacity:
                    busy || (fields.some((f) => f.required) && fields.some((f) => f.required && !(form[f.name]?.length)))
                      ? 0.6
                      : 1,
                }}
              >
                {busy ? "Сохраняем…" : editingId ? "Сохранить изменения" : "Создать"}
              </button>
            )}
          </div>
        </div>
      )}

      <div style={{ marginTop: 16, display: "grid", gap: 10 }}>
        {filteredItems.map((item: any) => (
          <div
            key={item.id ?? JSON.stringify(item)}
            className="card"
            style={{ padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)", position: "relative" }}
          >
            <div>{renderItem ? renderItem(item) : <pre style={{ margin: 0 }}>{JSON.stringify(item, null, 2)}</pre>}</div>
            <div style={{ position: "absolute", top: 10, right: 10, display: "flex", gap: 6 }}>
              {onUpdate && item.id && (
                <button
                  onClick={() => startEdit(item)}
                  className="card"
                  style={{ padding: "6px 10px", borderRadius: 10, cursor: "pointer" }}
                  disabled={busy}
                >
                  Редактировать
                </button>
              )}
              {onDelete && item.id && (
                <button
                  onClick={() => onDelete(item.id as number)}
                  className="card"
                  style={{
                    padding: "6px 10px",
                    borderRadius: 10,
                    cursor: "pointer",
                    background: "rgba(248,113,113,0.1)",
                    border: "1px solid rgba(248,113,113,0.25)",
                    color: "#fecdd3",
                  }}
                  disabled={busy}
                >
                  Удалить
                </button>
              )}
            </div>
          </div>
        ))}
        {filteredItems.length === 0 && <p style={{ margin: 0, color: "#94a3b8" }}>Нет записей под фильтр.</p>}
      </div>
    </section>
  );
}

function StatCard({ label, value, accent = "#38bdf8" }: { label: string; value: number | string; accent?: string }) {
  return (
    <div className="card" style={{ padding: 16, borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)" }}>
      <p style={{ margin: 0, color: "#cbd5e1", fontSize: 12, letterSpacing: 0.6 }}>{label}</p>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div style={{ fontSize: 26, fontWeight: 700 }}>{value}</div>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: accent, boxShadow: `0 0 16px ${accent}` }} />
      </div>
    </div>
  );
}

function SectionHeader({ title, caption }: { title: string; caption: string }) {
  return (
    <div>
      <h2 style={{ margin: "0 0 6px 0", fontSize: 22 }}>{title}</h2>
      <p style={{ margin: 0, color: "#94a3b8" }}>{caption}</p>
    </div>
  );
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(value));
}
