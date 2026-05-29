import { LayoutDashboard, PlusCircle, Clock, Calendar, BarChart2, Zap, Crown } from "lucide-react";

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
      background: "linear-gradient(180deg, #fffbf0 0%, #fdf8e8 100%)",
      minHeight: "100vh", padding: "24px 16px",
      display: "flex", flexDirection: "column",
      borderRight: "2px solid #f59e0b44",
      boxShadow: "4px 0 20px #d9770611",
      position: "sticky", top: 0
    }}>
      {/* Logo */}
      <div style={{ marginBottom: "40px", padding: "0 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
          <div style={{
            background: "linear-gradient(135deg, #d97706, #f59e0b)",
            borderRadius: "12px", padding: "9px",
            boxShadow: "0 4px 15px #d9770644",
            animation: "glow-gold 2s ease-in-out infinite"
          }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{
            fontSize: "22px", fontWeight: "900",
            background: "linear-gradient(135deg, #92400e, #d97706, #f59e0b)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite"
          }}>PostFlow</span>
        </div>
        <p style={{
          fontSize: "10px", color: "#d97706",
          marginLeft: "40px", letterSpacing: "3px",
          textTransform: "uppercase", fontWeight: "700"
        }}>✦ Gold Edition ✦</p>
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
        {links.map(({ id, label, icon: Icon, emoji }) => (
          <button key={id} onClick={() => setActivePage(id)} style={{
            display: "flex", alignItems: "center", gap: "12px",
            padding: "12px 14px", borderRadius: "12px",
            border: `1px solid ${activePage === id ? "#d9770644" : "transparent"}`,
            cursor: "pointer", width: "100%", textAlign: "left",
            background: activePage === id
              ? "linear-gradient(135deg, #fef3c7, #fde68a44)"
              : "transparent",
            color: activePage === id ? "#92400e" : "#a16207",
            fontWeight: activePage === id ? "700" : "500",
            fontSize: "14px", transition: "all 0.25s",
            boxShadow: activePage === id ? "0 4px 15px #d9770622" : "none"
          }}
            onMouseEnter={e => {
              if (activePage !== id) {
                e.currentTarget.style.background = "#fef9c3";
                e.currentTarget.style.color = "#92400e";
              }
            }}
            onMouseLeave={e => {
              if (activePage !== id) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#a16207";
              }
            }}
          >
            <Icon size={17} />
            {label}
            {activePage === id && <span style={{ marginLeft: "auto" }}>{emoji}</span>}
          </button>
        ))}
      </div>

      {/* Pro Card */}
      <div style={{
        background: "linear-gradient(135deg, #d97706, #f59e0b)",
        borderRadius: "16px", padding: "18px", marginTop: "24px",
        boxShadow: "0 8px 25px #d9770633"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <Crown size={16} color="white" />
          <p style={{ fontSize: "14px", fontWeight: "800", color: "white" }}>Pro Plan</p>
        </div>
        <p style={{ fontSize: "11px", color: "#fef3c7", marginBottom: "12px" }}>Unlock unlimited posts & analytics</p>
        <button style={{
          width: "100%", background: "white",
          color: "#d97706", border: "none", borderRadius: