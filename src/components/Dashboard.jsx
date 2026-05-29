import { FileText, Clock, CheckCircle, Edit3, TrendingUp, Zap } from "lucide-react";

export default function Dashboard({ posts }) {
  const scheduled = posts.filter(p => p.status === "scheduled").length;
  const posted = posts.filter(p => p.status === "posted").length;
  const drafts = posts.filter(p => p.status === "draft").length;

  const cards = [
    { label: "Total Posts", value: posts.length, icon: FileText, color: "#d97706", bg: "#fef3c7" },
    { label: "Scheduled", value: scheduled, icon: Clock, color: "#b45309", bg: "#fde68a" },
    { label: "Posted", value: posted, icon: CheckCircle, color: "#92400e", bg: "#fcd34d44" },
    { label: "Drafts", value: drafts, icon: Edit3, color: "#d97706", bg: "#fef9c3" },
  ];

  return (
    <div style={{ animation: "fade-up 0.5s ease-out" }}>
      {/* Header */}
      <div style={{ marginBottom: "36px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "8px" }}>
          <div style={{
            background: "linear-gradient(135deg, #d97706, #f59e0b)",
            borderRadius: "14px", padding: "10px",
            boxShadow: "0 4px 20px #d9770644"
          }}>
            <Zap size={22} color="white" />
          </div>
          <h2 style={{
            fontSize: "30px", fontWeight: "900",
            background: "linear-gradient(135deg, #92400e, #d97706, #f59e0b)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite"
          }}>Welcome Back! ✦</h2>
        </div>
        <p style={{ color: "#a16207", fontSize: "14px", marginLeft: "52px", fontWeight: "500" }}>
          Your luxury dashboard is ready to shine.
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
        {cards.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} style={{
            background: "white",
            borderRadius: "18px", padding: "24px",
            border: `1px solid ${color}33`,
            boxShadow: "0 4px 20px #d9770611",
            transition: "transform 0.3s, box-shadow 0.3s",
            cursor: "default", position: "relative", overflow: "hidden"
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = `0 16px 35px ${color}33`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 20px #d9770611";
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ fontSize: "42px", fontWeight: "900", color: color, marginBottom: "6px" }}>{value}</p>
                <p style={{ fontSize: "12px", color: "#a16207", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</p>
              </div>
              <div style={{ background: bg, borderRadius: "12px", padding: "10px" }}>
                <Icon size={22} color={color} />
              </div>
            </div>
            <div style={{
              position: "absolute", bottom: "0", left: "0", right: "0", height: "3px",
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`
            }} />
          </div>
        ))}
      </div>

      {/* Recent Posts */}
      <div style={{
        background: "white", borderRadius: "20px", padding: "28px",
        border: "1px solid #f59e0b33",
        boxShadow: "0 4px 25px #d9770611"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px" }}>
          <h3 style={{
            fontSize: "18px", fontWeight: "800",
            display: "flex", alignItems: "center", gap: "10px", color: "#92400e"
          }}>
            <TrendingUp size={18} color="#d97706" /> Recent Posts
          </h3>
          <span style={{
            fontSize: