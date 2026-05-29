import { FileText, Clock, CheckCircle, Edit3, TrendingUp, Zap } from "lucide-react";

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
    <div>
      <div style={{ marginBottom: "36px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "8px" }}>
          <div style={{
            background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
            borderRadius: "14px", padding: "10px",
            boxShadow: "0 0 25px #f59e0b66"
          }}>
            <Zap size={22} color="#0a0800" />
          </div>
          <h2 style={{
            fontSize: "30px", fontWeight: "900",
            background: "linear-gradient(135deg, #f59e0b, #fbbf24, #fde68a)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>Welcome Back! ✦</h2>
        </div>
        <p style={{ color: "#92400e", fontSize: "14px", marginLeft: "52px" }}>Your golden dashboard is ready.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} style={{
            background: "linear-gradient(135deg, #110e00, #1a1400)",
            borderRadius: "18px", padding: "24px",
            border: `1px solid ${color}33`,
            transition: "transform 0.3s, box-shadow 0.3s",
            cursor: "default", position: "relative", overflow: "hidden"
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = `0 20px 40px ${color}33`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ fontSize: "42px", fontWeight: "900", color: color, marginBottom: "6px" }}>{value}</p>
                <p style={{ fontSize: "12px", color: "#92400e", fontWeight: "600" }}>{label}</p>
              </div>
              <div style={{ background: `${color}22`, borderRadius: "12px", padding: "10px", border: `1px solid ${color}44` }}>
                <Icon size={20} color={color} />
              </div>
            </div>
            <div style={{
              position: "absolute", bottom: "0", left: "0", right: "0", height: "2px",
              background: `linear-gradient(90deg, transparent, ${color}88, transparent)`
            }} />
          </div>
        ))}
      </div>

      <div style={{
        background: "linear-gradient(135deg, #110e00, #0a0800)",
        borderRadius: "20px", padding: "28px",
        border: "1px solid #f59e0b22",
        boxShadow: "0 4px 30px #f59e0b08"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "800", display: "flex", alignItems: "center", gap: "10px", color: "#fbbf24" }}>
            <TrendingUp size={18} color="#f59e0b" /> Recent Posts
          </h3>
          <span style={{ fontSize: "12px", color: "#f59e0b", background: "#f59e0b11", padding: "5px 14px", borderRadius: "20px", border: "1px solid #f59e0b33", fontWeight: "600" }}>
            {posts.length} total
          </span>
        </div>

        {posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "56px 0", color: "#92400e" }}>
            <div style={{ fontSize: "52px", marginBottom: "16px" }}>✦</div>
            <p style={{ fontSize: "17px", fontWeight: "700", color: "#fbbf24", marginBottom: "6px" }}>No posts yet!</p>
            <p style={{ fontSize: "13px" }}>Create your first golden post!</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {posts.slice(-5).reverse().map(post => (
              <div key={post.id} style={{
                background: "#f59e0b08", borderRadius: "14px", padding: "18px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                border: "1px solid #f59e0b22", transition: "all 0.25s"
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "#f59e0b15";
                  e.currentTarget.style.transform = "translateX(4px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "#f59e0b08";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{
                    width: "44px", height: "44px", borderRadius: "12px",
                    background: "linear-gradient(135deg, #f59e0b, #d97706)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "18px", boxShadow: "0 4px 15px #f59e0b44", flexShrink: 0
                  }}>
                    {post.platform === "Twitter/X" ? "𝕏" : post.platform === "Instagram" ? "📸" : post.platform === "Facebook" ? "👤" : "💼"}
                  </div>
                  <div>
                    <p style={{ fontSize: "14px", color: "#fde68a", marginBottom: "4px" }}>
                      {post.content?.slice(0, 65)}{post.content?.length > 65 ? "..." : ""}
                    </p>
                    <p style={{ fontSize: "12px", color: "#92400e" }}>{post.platform} • {post.date}</p>
                  </div>
                </div>
                <span style={{
                  padding: "5px 14px", borderRadius: "20px", fontSize: "11px", fontWeight: "700",
                  background: "#f59e0b22", color: "#fbbf24", border: "1px solid #f59e0b44"
                }}>{post.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}