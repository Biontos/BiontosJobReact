import { useEffect, useState } from "react";
import { ProcessesAPI, type Process } from "../api/processes";
import { ShiftsAPI, type Shift } from "../api/shifts";
import { logout } from "../api/auth";

export default function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [processes, setProcesses] = useState<Process[]>([]);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  const [pName, setPName] = useState("");
  const [pDesc, setPDesc] = useState("");

  const [sName, setSName] = useState("");
  const [sStart, setSStart] = useState("");
  const [sEnd, setSEnd] = useState("");

  async function load() {
    setErr("");
    setLoading(true);
    try {
      const [p, s] = await Promise.all([ProcessesAPI.list(), ShiftsAPI.list()]);
      setProcesses(p);
      setShifts(s);
    } catch (e: any) {
      setErr(e?.message || String(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function addProcess() {
    setErr("");
    try {
      await ProcessesAPI.create({ name: pName.trim(), description: pDesc.trim() || null });
      setPName("");
      setPDesc("");
      await load();
    } catch (e: any) {
      setErr(e?.message || String(e));
    }
  }

  async function addShift() {
    setErr("");
    try {
      await ShiftsAPI.create({ name: sName.trim(), starts_at: sStart || null, ends_at: sEnd || null });
      setSName("");
      setSStart("");
      setSEnd("");
      await load();
    } catch (e: any) {
      setErr(e?.message || String(e));
    }
  }

  return (
    <div className="app-shell" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <p style={{ margin: 0, color: "#94a3b8", letterSpacing: 1.2, textTransform: "uppercase", fontSize: 12 }}>
            BiontosJob
          </p>
          <h1 style={{ margin: "4px 0 0 0", fontSize: 28 }}>
            <span className="text-gradient">Панель управления</span>
          </h1>
          <p style={{ margin: "4px 0 0 0", color: "#cbd5e1" }}>
            Управляйте процессами и сменами, данные тянутся напрямую из вашего API.
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={load}
            className="card"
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
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
        <StatCard label="Процессов" value={processes.length} />
        <StatCard label="Смен" value={shifts.length} />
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
        <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
          <section className="card glow-ring" style={{ padding: 18, position: "relative" }}>
            <div className="fade-grid" />
            <SectionHeader
              title="Процессы"
              caption="Создайте процессы и добавьте описание, чтобы команда понимала контекст"
            />

            <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
              <input
                placeholder="Название процесса"
                value={pName}
                onChange={(e) => setPName(e.target.value)}
                className="card"
                style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}
              />
              <input
                placeholder="Описание (необязательно)"
                value={pDesc}
                onChange={(e) => setPDesc(e.target.value)}
                className="card"
                style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}
              />
              <button
                onClick={addProcess}
                disabled={pName.trim().length < 2}
                className="glow-ring"
                style={{
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: "linear-gradient(120deg, #a855f7, #2563eb)",
                  color: "#f8fafc",
                  fontWeight: 600,
                  cursor: "pointer",
                  opacity: pName.trim().length < 2 ? 0.6 : 1,
                }}
              >
                Добавить процесс
              </button>
            </div>

            <div style={{ marginTop: 16, display: "grid", gap: 10 }}>
              {processes.map((p) => (
                <div
                  key={p.id}
                  className="card"
                  style={{ padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div style={{ fontWeight: 700, color: "#e2e8f0" }}>{p.name}</div>
                  {p.description && <div style={{ color: "#cbd5e1", marginTop: 4 }}>{p.description}</div>}
                </div>
              ))}
              {processes.length === 0 && (
                <p style={{ margin: 0, color: "#94a3b8" }}>Пока нет процессов — добавьте первый.</p>
              )}
            </div>
          </section>

          <section className="card glow-ring" style={{ padding: 18, position: "relative" }}>
            <div className="fade-grid" />
            <SectionHeader
              title="Смены"
              caption="Фиксируйте рабочие смены и временные окна, чтобы синхронизировать расписание"
            />

            <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
              <input
                placeholder="Название смены"
                value={sName}
                onChange={(e) => setSName(e.target.value)}
                className="card"
                style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
                <input
                  placeholder="Начало (строка или время)"
                  value={sStart}
                  onChange={(e) => setSStart(e.target.value)}
                  className="card"
                  style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}
                />
                <input
                  placeholder="Конец (опционально)"
                  value={sEnd}
                  onChange={(e) => setSEnd(e.target.value)}
                  className="card"
                  style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}
                />
              </div>
              <button
                onClick={addShift}
                disabled={sName.trim().length < 2}
                className="glow-ring"
                style={{
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: "linear-gradient(120deg, #22c55e, #06b6d4)",
                  color: "#f8fafc",
                  fontWeight: 600,
                  cursor: "pointer",
                  opacity: sName.trim().length < 2 ? 0.6 : 1,
                }}
              >
                Добавить смену
              </button>
            </div>

            <div style={{ marginTop: 16, display: "grid", gap: 10 }}>
              {shifts.map((s) => (
                <div
                  key={s.id}
                  className="card"
                  style={{ padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div style={{ fontWeight: 700, color: "#e2e8f0" }}>{s.name}</div>
                  {(s.starts_at || s.ends_at) && (
                    <div style={{ color: "#94a3b8", marginTop: 4 }}>
                      {s.starts_at || "?"} → {s.ends_at || "?"}
                    </div>
                  )}
                </div>
              ))}
              {shifts.length === 0 && <p style={{ margin: 0, color: "#94a3b8" }}>Смен пока нет.</p>}
            </div>
          </section>
        </div>
      )}
    </div>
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
