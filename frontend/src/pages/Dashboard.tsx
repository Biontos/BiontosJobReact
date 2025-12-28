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
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>BiontosJob — Dashboard</h1>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={load} style={{ padding: "8px 12px", cursor: "pointer" }}>
            Обновить
          </button>
          <button
            onClick={() => {
              logout();
              onLogout();
            }}
            style={{ padding: "8px 12px", cursor: "pointer" }}
          >
            Выйти
          </button>
        </div>
      </div>

      {err && <pre style={{ background: "#ffecec", padding: 10, borderRadius: 10 }}>{err}</pre>}

      {loading ? (
        <div>Загрузка…</div>
      ) : (
        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" }}>
          <section style={{ border: "1px solid #ddd", borderRadius: 14, padding: 16 }}>
            <h2 style={{ marginTop: 0 }}>Процессы</h2>

            <div style={{ display: "grid", gap: 8, marginBottom: 12 }}>
              <input
                placeholder="Название процесса"
                value={pName}
                onChange={(e) => setPName(e.target.value)}
                style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
              />
              <input
                placeholder="Описание (необязательно)"
                value={pDesc}
                onChange={(e) => setPDesc(e.target.value)}
                style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
              />
              <button onClick={addProcess} disabled={pName.trim().length < 2} style={{ padding: "10px 12px" }}>
                Добавить процесс
              </button>
            </div>

            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {processes.map((p) => (
                <li key={p.id}>
                  <b>{p.name}</b>
                  {p.description ? ` — ${p.description}` : ""}
                </li>
              ))}
            </ul>
          </section>

          <section style={{ border: "1px solid #ddd", borderRadius: 14, padding: 16 }}>
            <h2 style={{ marginTop: 0 }}>Смены</h2>

            <div style={{ display: "grid", gap: 8, marginBottom: 12 }}>
              <input
                placeholder="Название смены"
                value={sName}
                onChange={(e) => setSName(e.target.value)}
                style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
              />
              <input
                placeholder="Начало (пока строкой, можно пусто)"
                value={sStart}
                onChange={(e) => setSStart(e.target.value)}
                style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
              />
              <input
                placeholder="Конец (пока строкой, можно пусто)"
                value={sEnd}
                onChange={(e) => setSEnd(e.target.value)}
                style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
              />
              <button onClick={addShift} disabled={sName.trim().length < 2} style={{ padding: "10px 12px" }}>
                Добавить смену
              </button>
            </div>

            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {shifts.map((s) => (
                <li key={s.id}>
                  <b>{s.name}</b>
                  {(s.starts_at || s.ends_at) ? ` — ${s.starts_at || "?"} → ${s.ends_at || "?"}` : ""}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
