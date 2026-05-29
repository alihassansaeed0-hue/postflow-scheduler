import { LayoutDashboard, PlusCircle, Clock, Calendar, BarChart2, Zap } from "lucide-react";

const links = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, emoji: "🏠" },
  { id: "create", label: "Create Post", icon: PlusCircle, emoji: "✍️" },
  { id: "scheduled", label: "Scheduled", icon: Clock, emoji: "⏰" },
  { id: "calendar", label: "Calendar", icon: Calendar, emoji: "📅" },
  { id: "analytics", label: "Analytics", icon: BarChart2, emoji: "📊" },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <div style={{
      width: "260px",
      background: "linear-gradient(180deg, #0d0015 0%, #080010 100%)",
      minHeight: "100vh", padding: "24px 16px",
      display: "flex", flexDirection: "column",
      borderRight: "1px solid #9333ea22",
      position: "sticky", top: 0,
      boxShadow: "4px 0 30px #9333ea11"
    }}>
      {/* Logo */}
      <div style={{ marginBottom: "40px", padding: "0 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
          <div style={{
            background: "linear-gradient(135deg, #9333ea, #7c3aed)",
            borderRadius: "10px", padding: "8px",
            boxShadow: "0 0 20px #9333ea66",
            animation: "glow 2s ease-in-out infinite"
          }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{
            fontSize: "20px", fontWeight: "800",
            background: "linear-gradient(135deg, #c084fc, #e879f9)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>PostFlow</span>
        </div>
        <p style={{ fontSize: "11px", color: "#6b21a8", marginLeft: "38px", letterSpacing: "2px", textTransform: "uppercase" }}>Cyber Scheduler</p>
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
        {links.map(({ id, label, icon: Icon, emoji }) => (
          <button key={id} onClick={() => setActivePage(id)} style={{
            display: "flex", alignItems: "center", gap: "12px",
            padding: "12px 14px", borderRadius: "10px", border: "1px solid",
            borderColor: activePage === id ? "#9333ea55" : "transparent",
            cursor: "pointer", width: "100%", textAlign: "left",
            background: activePage === id ? "linear-gradient(135deg, #9333ea22, #7c3aed11)" : "transparent",
            color: activePage === id ? "#c084fc" : "#6b7280",
            fontWeight: activePage === id ? "600" : "400",
            fontSize: "14px", transition: "all 0.2s",
            boxShadow: activePage === id ? "0 0 20px #9333ea22" : "none"
          }}
            onMouseEnter={e => { if (activePage !== id) { e.currentTarget.style.background = "#9333ea11"; e.currentTarget.style.color = "#a855f7"; }}}
            onMouseLeave={e => { if (activePage !== id) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#6b7280"; }}}
          >
            <Icon size={18} />
            {label}
            {activePage === id && <span style={{ marginLeft: "auto", fontSize: "14px" }}>{emoji}</span>}
          </button>
        ))}
      </div>

      {/* Bottom Card */}
      <div style={{
        background: "linear-gradient(135deg, #9333ea22, #7c3aed11)",
        borderRadius: "16px", padding: "16px",
        border: "1px solid #9333ea33", marginTop: "24px",
        animation: "pulse-border 2s ease-in-out infinite"
      }}>
        <p style={{ fontSize: "13px", fontWeight: "700", marginBottom: "4px", color: "#c084fc" }}>⚡ Pro Plan</p>
        <p style={{ fontSize: "11px", color: "#7c3aed", marginBottom: "12px" }}>Unlock unlimited posts</p>
        <button style={{
          width: "100%",
          background: "linear-gradient(135deg, #9333ea, #7c3aed)",
          color: "white", border: "none", borderRadius: "8px",
          padding: "8px", fontSize: "12px", fontWeight: "700", cursor: "pointer",
          boxShadow: "0 0 15px #9333ea44"
        }}>Upgrade Now →</button>
      </div>
    </div>
  );
}