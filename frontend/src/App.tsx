import { useEffect, useState } from "react";
import { getToken } from "./api/client";
import { me, type User } from "./api/auth";
import LoginPage from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let active = true;
    async function check() {
      setChecking(true);
      try {
        const token = getToken();
        if (!token) {
          if (!active) return;
          setUser(null);
          setAuthed(false);
          return;
        }

        const profile = await me();
        if (!active) return;
        setUser(profile);
        setAuthed(true);
      } catch {
        if (!active) return;
        setUser(null);
        setAuthed(false);
      } finally {
        if (active) setChecking(false);
      }
    }
    check();
    return () => {
      active = false;
    };
  }, []);

  if (checking)
    return (
      <div className="app-shell" style={{ display: "grid", placeItems: "center" }}>
        <div className="card" style={{ padding: 24 }}>
          <div className="fade-grid" />
          <p style={{ margin: 0, fontSize: 16, letterSpacing: 0.3 }}>Проверяем сессию…</p>
        </div>
      </div>
    );

  return authed ? (
    <Dashboard
      user={user}
      onLogout={() => {
        setAuthed(false);
        setUser(null);
      }}
    />
  ) : (
    <LoginPage
      onDone={() => {
        setAuthed(true);
        setChecking(true);
        me().then(setUser).finally(() => setChecking(false));
      }}
    />
  );
}
