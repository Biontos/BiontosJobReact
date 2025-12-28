import { useEffect, useState } from "react";
import { getToken } from "./api/client";
import { me } from "./api/auth";
import LoginPage from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        if (!getToken()) {
          setAuthed(false);
          return;
        }
        await me();
        setAuthed(true);
      } catch {
        setAuthed(false);
      } finally {
        setChecking(false);
      }
    })();
  }, []);

  if (checking) return <div style={{ padding: 24, fontFamily: "system-ui" }}>Загрузка…</div>;

  return authed ? (
    <Dashboard onLogout={() => setAuthed(false)} />
  ) : (
    <LoginPage onDone={() => setAuthed(true)} />
  );
}
