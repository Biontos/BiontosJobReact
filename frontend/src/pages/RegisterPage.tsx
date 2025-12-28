
import { useState } from "react";
import { authApi } from "@/features/auth/api";

export function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await authApi.register({ email, password });
      setStatus("OK: пользователь создан");
    } catch (err: any) {
      setStatus(`Ошибка: ${err?.message || "unknown"}`);
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360 }}>
      <h2>Регистрация</h2>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" type="password" />
      <button type="submit">Создать</button>
      {status && <p>{status}</p>}
    </form>
  );
}
