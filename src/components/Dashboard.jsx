import { FileText, Clock, CheckCircle, Edit3, TrendingUp, Zap } from "lucide-react";

export default function Dashboard({ posts }) {
  const scheduled = posts.filter(p => p.status === "scheduled").length;
  const posted = posts.filter(p => p.status === "posted").length;
  const drafts = posts.filter(p => p.status === "draft").length;

  const cards = [
    { label: "Total Posts", value: posts.length, icon: FileText, color: "#6366f1", light: "#ede9fe" },
    { label: "Scheduled", value: scheduled, icon: Clock, color: "#f59e0b", light: "#fef3c7" },
    { label: "Posted", value: posted, icon: CheckCircle, color: "#10b981", light: "#d1fae5" },
    { label: "Drafts", value: drafts, icon: Edit3, color: "#8b5cf6", light: "#ede9fe" },
  ];

  return (
    <div style={{ animation: "fade-up 0.5s ease-out" }}>
      <div style={{ marginBottom: "32px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>
          Welcome Back! 👋
        </h2>
        <p style={{ color: "#94a3b8", fontSize: "14px" }}>Here's your social media overview for today.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
        {cards.map(({ label, value, icon: Icon, color, light }) => (
          <div key={label} style={{
            background: "white", borderRadius: "16px", padding: "24px",
            border: "1px solid #f1f5f9",
            boxShadow: "0 2px 15px #00000008",
            transition: "transform 0.2s, box-shadow 0.2s",
            cursor: "default"
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 30px ${color}22`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 15px #00000008"; }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ fontSize: "40px", fontWeight: "800", color: color, marginBottom: "4px" }}>{value}</p>
                <p style={{ fontSize: "13px", color: "#94a3b8", fontWeight: "500" }}>{label}</p>
              </div>
              <div style={{ background: light, borderRadius: "12px", padding: "10px" }}>
                <Icon size={22} color={color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        background: "white", borderRadius: "20px", padding: "24px",
        border: "1px solid #f1f5f9", boxShadow: "0 2px 15px #00000008"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", display: "flex", alignItems: "center", gap: "8px" }}>
            <TrendingUp size={18} color="#6366f1" /> Recent Posts
          </h3>
          <span style={{ fontSize: "12px", color: "#94a3b8", background: "#f8fafc", padding: "4px 12px", borderRadius: "20px", border: "1px solid #e2e8f0" }}>
            {posts.length} total
          </span>
        </div>

        {posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px", color: "#94a3b8" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px", display: "inline-block", animation: "float 3s ease-in-out infinite" }}>📭</div>
            <p style={{ fontSize: "16px", fontWeight: "600", color: "#374151", marginBottom: "4px" }}>No posts yet!</p>
            <p style={{ fontSize: "13px" }}>Create your first post to get started.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {posts.slice(-5).reverse().map(post => (
              <div key={post.id} style={{
                background: "#f8fafc", borderRadius: "12px", padding: "16px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                border: "1px solid #f1f5f9", transition: "all 0.2s"
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "#f1f5f9"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#f8fafc"; }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{
                    width: "42px", height: "42px", borderRadius: "10px",
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px"
                  }}>
                    {post.platform === "Twitter/X" ? "𝕏" : post.platform === "Instagram" ? "📸" : post.platform === "Facebook" ? "👤" : "💼"}
                  </div>
                  <div>
                    <p style={{ fontSize: "14px", color: "#1e293b", marginBottom: "3px" }}>
                      {post.content?.slice(0, 60)}{post.content?.length > 60 ? "..."