import React from "react";
import { useAuth } from "../auth/AuthProvider";

export function DashboardPage() {
  const { user } = useAuth();

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={card}>
        <div style={{ fontSize: 18, fontWeight: 900 }}>Dashboard</div>
        <div style={{ opacity: 0.8, marginTop: 6 }}>
          Welcome: <b>{user?.email || user?.id}</b>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        <div style={card}><div style={kpiTitle}>Users</div><div style={kpiValue}>—</div></div>
        <div style={card}><div style={kpiTitle}>Shifts</div><div style={kpiValue}>—</div></div>
        <div style={card}><div style={kpiTitle}>Picks</div><div style={kpiValue}>—</div></div>
      </div>
    </div>
  );
}

const card: React.CSSProperties = {
  padding: 16,
  borderRadius: 16,
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.10)",
};

const kpiTitle: React.CSSProperties = { opacity: 0.8, fontSize: 12 };
const kpiValue: React.CSSProperties = { fontSize: 28, fontWeight: 900, marginTop: 6 };
