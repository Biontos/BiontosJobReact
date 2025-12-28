import { useState } from "react";
import { login, register } from "../api/auth";

export default function LoginPage({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState("admin@biontosjob.local");
  const [password, setPassword] = useState("admin");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [err, setErr] = useState("");

  async function submit() {
    setErr("");
    try {
      if (mode === "register") {
        await register(email, password);
        // после регистрации сразу логин
      }
      await login(email, password);
      onDone();
    } catch (e: any) {
      setErr(e?.message || String(e));
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "system-ui" }}>
      <div style={{ width: 420, border: "1px solid #ddd", borderRadius: 14, padding: 18 }}>
        <h1 style={{ margin: 0, fontSize: 26 }}>BiontosJob</h1>
        <p style={{ marginTop: 6, opacity: 0.7 }}>Вход / регистрация</p>

        {err && <pre style={{ background: "#ffecec", padding: 10, borderRadius: 10 }}>{err}</pre>}

        <div style={{ display: "grid", gap: 10 }}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email"
            style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
            type="password"
            style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
          />

          <button onClick={submit} style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer" }}>
            {mode === "login" ? "Войти" : "Зарегистрироваться"}
          </button>

          <button
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer" }}
          >
            Переключить на: {mode === "login" ? "регистрацию" : "вход"}
          </button>
        </div>
      </div>
    </div>
  );
}
