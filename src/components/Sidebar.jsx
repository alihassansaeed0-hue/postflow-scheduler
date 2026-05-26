import { LayoutDashboard, PlusCircle, Clock, Calendar, BarChart2, Zap, Sparkles } from "lucide-react";
import { useState } from "react";

const links = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, emoji: "🏠" },
  { id: "create", label: "Create Post", icon: PlusCircle, emoji: "✍️" },
  { id: "scheduled", label: "Scheduled", icon: Clock, emoji: "⏰" },
  { id: "calendar", label: "Calendar", icon: Calendar, emoji: "📅" },
  { id: "analytics", label: "Analytics", icon: BarChart2, emoji: "📊" },
];

export default function Sidebar({ activePage, setActivePage }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      width: "260px",
      background: "linear-gradient(180deg, #080c1a 0%, #0d1117 100%)",
      minHeight: "100vh", padding: "24px 16px",
      display: "flex", flexDirection: "column",
      borderRight: "1px solid #ffffff08",
      position: "sticky", top: 0
    }}>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes glow { 0%,100%{box-shadow:0 0 10px #6366f144} 50%{box-shadow:0 0 25px #6366f188, 0 0 40px #8b5cf644} }
        .nav-btn { transition: all 0.3s cubic-bezier(0.4,0,0.2,1) !important; }
        .nav-btn:hover { transform: translateX(6px) !important; }
      `}</style>

      {/* Logo */}
      <div style={{ marginBottom: "40px", padding: "0 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
          <div style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            borderRadius: "12px", padding: "8px",
            animation: "glow 2s infinite"
          }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{
            fontSize: "22px", fontWeight: "800",
            background: "linear-gradient(135deg, #818cf8, #a78bfa, #c4b5fd)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>PostFlow</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginLeft: "38px" }}>
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981", animation: "pulse 2s infinite" }} />
          <p style={{ fontSize: "11px", color: "#475569" }}>AI Social Scheduler</p>
        </div>
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
        {links.map(({ id, label, icon: Icon, emoji }) => (
          <button key={id} onClick={() => setActivePage(id)}
            className="nav-btn"
            onMouseEnter={() => setHovered(id)}
            onMouseLeave={() => setHovered(null)}
            style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "12px 14px", borderRadius: "12px", border: "none",
              cursor: "pointer", width: "100%", textAlign: "left",
              background: activePage === id
                ? "linear-gradient(135deg, #6366f133, #8b5cf622)"
                : hovered === id ? "#ffffff08" : "transparent",
              color: activePage === id ? "#a78bfa" : hovered === id ? "#e2e8f0" : "#64748b",
              fontWeight: activePage === id ? "600" : "400",
              fontSize: "14px",
              borderLeft: activePage === id ? "3px solid #6366f1" : "3px solid transparent",
            }}>
            <div style={{
              background: activePage === id ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : "#ffffff0a",
              borderRadius: "8px", padding: "6px",
              transition: "all 0.3s",
              animation: activePage === id ? "float 3s infinite" : "none"
            }}>
              <Icon size={16} color={activePage === id ? "white" : "#64748b"} />
            </div>
            {label}
            {activePage === id && (
              <span style={{ marginLeft: "auto", fontSize: "14px" }}>{emoji}</span>
            )}
          </button>
        ))}
      </div>

      {/* Pro Card */}
      <div style={{
        background: "linear-gradient(135deg, #6366f122, #8b5cf622)",
        borderRadius: "16px", padding: "16px",
        border: "1px solid #6366f133", marginTop: "24px",
        position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: "-30px", right: "-30px",
          width: "80px", height: "80px", borderRadius: "50%",
          background: "linear-gradient(135deg, #6366f144, #8b5cf644)"
        }} />
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
          <Sparkles size={14} color="#f59e0b" />
          <p style={{ fontSize: "13px", fontWeight: "700", color: "#f1f5f9" }}>Pro Plan</p>
        </div>
        <p style={{ fontSize: "11px", color: "#64748b", marginBottom: "12px" }}>Unlock unlimited posts & analytics</p>
        <button style={{
          width: "100%",
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          color: "white", border: "none", borderRadius: "8px",
          padding: "8px", fontSize: "12px", fontWeight: "600", cursor: "pointer",
          transition: "opacity 0.2s"
        }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >⚡ Upgrade Now →</button>
      </div>
    </div>
  );
}