import { LayoutDashboard, PlusCircle, Clock, Calendar, BarChart2, Zap } from "lucide-react";

const links = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "create", label: "Create Post", icon: PlusCircle },
  { id: "scheduled", label: "Scheduled", icon: Clock },
  { id: "calendar", label: "Calendar", icon: Calendar },
  { id: "analytics", label: "Analytics", icon: BarChart2 },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <div style={{
      width: "260px",
      background: "white",
      minHeight: "100vh", padding: "24px 16px",
      display: "flex", flexDirection: "column",
      borderRight: "1px solid #e2e8f0",
      boxShadow: "4px 0 20px #00000008",
      position: "sticky", top: 0
    }}>
      <div style={{ marginBottom: "40px", padding: "0 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
          <div style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            borderRadius: "10px", padding: "8px",
            boxShadow: "0 4px 15px #6366f144"
          }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{
            fontSize: "20px", fontWeight: "800",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>PostFlow</span>
        </div>
        <p style={{ fontSize: "11px", color: "#94a3b8", marginLeft: "38px", letterSpacing: "1px", textTransform: "uppercase" }}>Social Scheduler</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
        {links.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActivePage(id)} style={{
            display: "flex", alignItems: "center", gap: "12px",
            padding: "12px 14px", borderRadius: "10px", border: "none",
            cursor: "pointer", width: "100%", textAlign: "left",
            background: activePage === id ? "linear-gradient(135deg, #6366f111, #8b5cf611)" : "transparent",
            color: activePage === id ? "#6366f1" : "#64748b",
            fontWeight: activePage === id ? "600" : "400",
            fontSize: "14px", transition: "all 0.2s",
            borderLeft: activePage === id ? "3px solid #6366f1" : "3px solid transparent",
          }}
            onMouseEnter={e => { if (activePage !== id) { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.color = "#374151"; }}}
            onMouseLeave={e => { if (activePage !== id) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#64748b"; }}}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>

      <div style={{
        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        borderRadius: "16px", padding: "20px", marginTop: "24px",
        boxShadow: "0 8px 25px #6366f133"
      }}>
        <p style={{ fontSize: "14px", fontWeight: "700", marginBottom: "4px", color: "white" }}>⚡ Go Pro</p>
        <p style={{ fontSize: "12px", color: "#c7d2fe", marginBottom: "14px" }}>Unlock unlimited posts & analytics</p>
        <button style={{
          width: "100%", background: "white",
          color: "#6366f1", border: "none", borderRadius: "8px",
          padding: "8px", fontSize: "13px", fontWeight: "700", cursor: "pointer"
        }}>Upgrade Now →</button>
      </div>
    </div>
  );
}