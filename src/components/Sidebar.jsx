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
      background: "linear-gradient(180deg, #110e00 0%, #0a0800 100%)",
      minHeight: "100vh", padding: "24px 16px",
      display: "flex", flexDirection: "column",
      borderRight: "1px solid #f59e0b22",
      boxShadow: "4px 0 30px #f59e0b08",
      position: "sticky", top: 0,
      animation: "slide-in 0.5s ease-out"
    }}>

      {/* Logo */}
      <div style={{ marginBottom: "40px", padding: "0 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
          <div style={{
            background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
            borderRadius: "12px", padding: "9px",
            animation: "glow-gold 2s ease-in-out infinite"
          }}>
            <Zap size={18} color="#0a0800" />
          </div>
          <span style={{
            fontSize: "22px", fontWeight: "900",
            background: "linear-gradient(135deg, #f59e0b, #fbbf24, #fde68a, #fbbf24)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite"
          }}>PostFlow</span>
        </div>
        <p style={{
          fontSize: "10px", color: "#92400e",
          marginLeft: "40px", letterSpacing: "3px", textTransform: "uppercase"
        }}>✦ Gold Edition ✦</p>
      </div>

      {/* Nav */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1 }}>
        {links.map(({ id, label, icon: Icon, emoji }, i) => (
          <button key={id} onClick={() => setActivePage(id)} style={{
            display: "flex", alignItems: "center", gap: "12px",
            padding: "12px 14px", borderRadius: "12px",
            border: `1px solid ${activePage === id ? "#f59e0b55" : "transparent"}`,
            cursor: "pointer", width: "100%", textAlign: "left",
            background: activePage === id
              ? "linear-gradient(135deg, #f59e0b22, #fbbf2411)"
              : "transparent",
            color: activePage === id ? "#fbbf24" : "#78716c",
            fontWeight: activePage === id ? "700" : "400",
            fontSize: "14px", transition: "all 0.25s",
            boxShadow: activePage === id ? "0 4px 20px #f59e0b22" : "none",
            animationDelay: `${i * 0.1}s`
          }}
            onMouseEnter={e => {
              if (activePage !== id) {
                e.currentTarget.style.background = "#f59e0b11";
                e.currentTarget.style.color = "#fbbf24";
                e.currentTarget.style.borderColor = "#f59e0b33";
              }
            }}
            onMouseLeave={e => {
              if (activePage !== id) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#78716c";
                e.currentTarget.style.borderColor = "transparent";
              }
            }}
          >
            <Icon size={17} />
            {label}
            {activePage === id && (
              <span style={{ marginLeft: "auto", fontSize: "14px" }}>{emoji}</span>
            )}
          </button>
        ))}
      </div>

      {/* Pro Card */}
      <div style={{
        background: "linear-gradient(135deg, #f59e0b, #d97706)",
        borderRadius: "16px", padding: "18px", marginTop: "24px",
        boxShadow: "0 8px 30px #f59e0b44",
        animation: "glow-gold 3s ease-in-out infinite"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <Crown size={16} color="#0a0800" />
          <p style={{ fontSize: "14px", fontWeight: "800", color: "#0a0800" }}>Pro Plan</p>
        </div>
        <p style={{ fontSize: "11px", color: "#451a03", marginBottom: "12px" }}>Unlock unlimited posts & analytics</p>
        <button style={{
          width: "100%", background: "#0a0800