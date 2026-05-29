import { FileText, Clock, CheckCircle, Edit3, TrendingUp, Zap, Star } from "lucide-react";

export default function Dashboard({ posts }) {
  const scheduled = posts.filter(p => p.status === "scheduled").length;
  const posted = posts.filter(p => p.status === "posted").length;
  const drafts = posts.filter(p => p.status === "draft").length;

  const cards = [
    { label: "Total Posts", value: posts.length, icon: FileText, color: "#f59e0b" },
    { label: "Scheduled", value: scheduled, icon: Clock, color: "#fbbf24" },
    { label: "Posted", value: posted, icon: CheckCircle, color: "#fde68a" },
    { label: "Drafts", value: drafts, icon: Edit3, color: "#fcd34d" },
  ];

  return (
    <div style={{ animation: "fade-up 0.6s ease-out" }}>

      {/* Header */}
      <div style={{ marginBottom: "36px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "8px" }}>
          <div style={{
            background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
            borderRadius: "14px", padding: "10px",
            animation: "glow-gold 2s ease-in-out infinite"
          }}>
            <Zap size={22} color="#0a0800" />
          </div>
          <h2 style={{
            fontSize: "30px", fontWeight: "900",
            background: "linear-gradient(135deg, #f59e0b, #fbbf24, #fde68a, #fbbf24)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite"
          }}>Welcome Back! ✦</h2>
        </div>
        <p style={{ color: "#92400e", fontSize: "14px", marginLeft: "52px", letterSpacing: "0.5px" }}>
          Your golden dashboard is ready to shine.
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
        {cards.map(({ label, value, icon: Icon, color }, i) => (
          <div key={label} style={{
            background: "linear-gradient(135deg, #110e00, #1a1400)",
            borderRadius: "18px", padding: "24px",
            border: `1px solid ${color}33`,
            transition: "transform 0.3s, box-shadow 0.3s",
            cursor: "default", position: "relative", overflow: "hidden",
            animationDelay: `${i * 0.1}s`
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
              e.currentTarget.style.boxShadow = `0 20px 40px ${color}33`;
              e.currentTarget.style.borderColor = `${color}77`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.borderColor = `${color}33`;
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{
                  fontSize: "42px", fontWeight: "900", color: color,
                  textShadow: `0 0 20px ${color}88`, marginBottom: "6px"
                }}>{value}</p>
                <p style={{ fontSize: "12px", color: "#92400e", fontWeight: "600", letterSpacing: "0.5px" }}>{label}</p>
              </div>
              <div style={{
                background: `${color}22`, borderRadius: "12px", padding: "10px",
                border: `1px solid ${color}44`
              }}>
                <Icon size={20} color={color} />
              </div>
            </div>
            {/* Glow circle */}
            <div style={{
              position: "absolute", bottom: "-40px", right: "-40px",
              width: "120px", height: "120px", borderRadius: "50%",
              background: `${color}08`
            }} />
            {/* Shimmer line */}
            <div style={{
              position: "absolute", bottom: "0", left: "0", right: "0",
              height: "2px",
              background: `linear-gradient(90deg, transparent, ${color}88, transparent)`
            }} />
          </div>
        ))}
      </div>

      {/* Recent Posts */}
      <div style={{
        background: "linear-gradient(135deg, #110e00, #0a0800)",
        borderRadius: "20px", padding: "28px",
        border: "1px solid #f59e0b22",
        boxShadow: "0 4px 30px #f59e0b08",
        animation: "pulse-gold 3s ease-in-out infinite"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px" }}>
          <h3 style={{
            fontSize: "18px", fontWeight: "800",
            display: "flex", alignItems: "center", gap: "10px",
            color: "#fbbf24"
          }}>
            <TrendingUp size={18} color="#f59e0b" />
            Recent Posts
          </h3>
          <span style={{
            fontSize: "12px", color: "#f59e0b",
            background: "#f59e0b11", padding: "5px 14px",
            borderRadius: "20px", border: "1px solid #f59e0b33",
            fontWeight: "600"
          }}>
            {posts.length} total ✦
          </span>
        </div>

        {posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "56px 0", color: "#92400e" }}>
            <div style={{
              fontSize: "52px", marginBottom: "16px",
              display: "inline-block", animation: "float 3s ease-in-out infinite"
            }}>✦</div>
            <p style={{ fontSize: "17px", fontWeight: "700", color: "#fbbf24", marginBottom: "6px" }}>No posts yet!</p>
            <p st