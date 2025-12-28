import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";

export function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("admin@biontosjob.local");
  const [password, setPassword] = useState("admin");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await login(email, password);
      nav("/", { replace: true });
    } catch (err: any) {
      setError(err?.message || "Login failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0b1220", color: "#e8eefc", display: "grid", placeItems: "center" }}>
      <div style={{ width: 420, padding: 22, borderRadius: 18, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)" }}>
        <div style={{ fontSize: 26, fontWeight: 900 }}>BiontosJob</div>
        <div style={{ opacity: 0.8, marginTop: 6 }}>Login to continue</div>

        <form onSubmit={onSubmit} style={{ marginTop: 18, display: "grid", gap: 10 }}>
          <input style={inpStyle} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" />
          <input style={inpStyle} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" type="password" />
          <button disabled={busy} style={btnStyle}>{busy ? "..." : "Login"}</button>
          {error && <div style={{ color: "#ff8a8a", fontSize: 12 }}>{error}</div>}
        </form>

        <div style={{ marginTop: 14, opacity: 0.7, fontSize: 12 }}>
          Если логин не подходит — скажи какие данные юзера есть в БД (или сделаем регистрацию).
        </div>
      </div>
    </div>
  );
}

const inpStyle: React.CSSProperties = {
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,0.16)",
  background: "rgba(0,0,0,0.25)",
  color: "#e8eefc",
  outline: "none",
};

const btnStyle: React.CSSProperties = {
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,0.16)",
  background: "rgba(124,92,255,0.35)",
  color: "#e8eefc",
  cursor: "pointer",
  fontWeight: 800,
};
