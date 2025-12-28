import { useMemo, useState } from "react";
import { login, register } from "../api/auth";

export default function LoginPage({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState("admin@biontosjob.local");
  const [password, setPassword] = useState("admin");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const title = useMemo(
    () => (mode === "login" ? "Добро пожаловать назад" : "Создайте новую команду"),
    [mode],
  );

  async function submit() {
    setErr("");
    setLoading(true);
    try {
      if (mode === "register") {
        await register(email, password);
      }
      await login(email, password);
      onDone();
    } catch (e: any) {
      setErr(e?.message || String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell" style={{ display: "grid", placeItems: "center" }}>
      <div className="card glow-ring" style={{ width: 520, position: "relative" }}>
        <div className="fade-grid" />
        <div style={{ padding: "28px 26px 26px 26px", position: "relative" }}>
          <p style={{ margin: 0, letterSpacing: 1.2, textTransform: "uppercase", fontSize: 12, color: "#94a3b8" }}>
            BiontosJob — доступ к панели
          </p>
          <h1 style={{ margin: "6px 0 10px 0", fontSize: 28 }}>
            <span className="text-gradient">{title}</span>
          </h1>
          <p style={{ marginTop: 0, color: "#cbd5e1" }}>
            Войдите под администратором, чтобы управлять процессами и сменами. Всё работает через ваш
            готовый бэкэнд.
          </p>

          {err && (
            <div style={{ marginTop: 12, padding: 12, borderRadius: 12, background: "rgba(248,113,113,0.12)", color: "#fecaca" }}>
              {err}
            </div>
          )}

          <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
            <label style={{ display: "grid", gap: 6 }}>
              <span style={{ fontSize: 13, color: "#cbd5e1" }}>Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="card"
                style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}
              />
            </label>

            <label style={{ display: "grid", gap: 6 }}>
              <span style={{ fontSize: 13, color: "#cbd5e1" }}>Пароль</span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                type="password"
                className="card"
                style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}
              />
            </label>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={submit}
                disabled={loading}
                className="glow-ring"
                style={{
                  flex: 1,
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: "linear-gradient(120deg, #2563eb, #22c55e)",
                  color: "#f8fafc",
                  fontWeight: 600,
                  cursor: "pointer",
                  opacity: loading ? 0.7 : 1,
                  transition: "transform 0.1s ease",
                }}
              >
                {loading ? "Подождите…" : mode === "login" ? "Войти" : "Зарегистрироваться"}
              </button>
              <button
                onClick={() => setMode(mode === "login" ? "register" : "login")}
                disabled={loading}
                className="card"
                style={{
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.06)",
                  color: "#e2e8f0",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {mode === "login" ? "Создать аккаунт" : "У меня уже есть доступ"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
