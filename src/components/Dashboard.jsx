import { FileText, Clock, CheckCircle, Edit3, TrendingUp, Zap, ArrowUpRight } from "lucide-react";

export default function Dashboard({ posts }) {
  const scheduled = posts.filter(p => p.status === "scheduled").length;
  const posted = posts.filter(p => p.status === "posted").length;
  const drafts = posts.filter(p => p.status === "draft").length;

  const cards = [
    { label: "Total Posts", value: posts.length, icon: FileText, color: "#6366f1", gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)" },
    { label: "Scheduled", value: scheduled, icon: Clock, color: "#f59e0b", gradient: "linear-gradient(135deg, #f59e0b, #f97316)" },
    { label: "Posted", value: posted, icon: CheckCircle, color: "#10b981", gradient: "linear-gradient(135deg, #10b981, #06b6d4)" },
    { label: "Drafts", value: drafts, icon: Edit3, color: "#a78bfa", gradient: "linear-gradient(135deg, #a78bfa, #ec4899)" },
  ];

  return (
    <div style={{ animation: "fadeInUp 0.5s ease" }}>
      <style>{`
        @keyframes fadeInUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeInCard { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }
        .stat-card { transition: all 0.3s cubic-bezier(0.4,0,0.2,1) !important; }
        .stat-card:hover { transform: translateY(-8px) scale(1.02) !important; }
        .post-row { transition: all 0.2s ease !important; }
        .post-row:hover { transform: translateX(4px) !important; background: #ffffff0f !important; }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: "32px", animation: "fadeInUp 0.4s ease" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "8px" }}>
          <div style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            borderRadius: "14px", padding: "10px",
            boxShadow: "0 0 30px #6366f155"
          }}>
            <Zap size={22} color="white" />
          </div>
          <div>
            <h2 style={{
              fontSize: "30px", fontWeight: "800",
              background: "linear-gradient(135deg, #ffffff, #a78bfa)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>Welcome Back! 👋</h2>
            <p style={{ color: "#475569", fontSize: "14px" }}>Here's your social media overview</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
        {cards.map(({ label, value, icon: Icon, color, gradient }, i) => (
          <div key={label} className="stat-card" style={{
            background: "linear-gradient(135deg, #1a2035, #141929)",
            borderRadius: "20px", padding: "24px",
            border: `1px solid ${color}33`,
            animation: `fadeInCard 0.5s ease ${i * 0.1}s both`,
            position: "relative", overflow: "hidden", cursor: "pointer"
          }}>
            {/* Glow bg */}
            <div style={{
              position: "absolute", top: "-40px", right: "-40px",
              width: "100px", height: "100px", borderRadius: "50%",
              background: color + "22", filter: "blur(20px)"
            }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative" }}>
              <div>
                <p style={{ fontSize: "38px", fontWeight: "800", color: "#fff", lineHeight: 1 }}>{value}</p>
                <p style={{ fontSize: "13px", color: "#64748b", marginTop: "6px", fontWeight: "500" }}>{label}</p>
              </div>
              <div style={{ background: gradient, borderRadius: "12px", padding: "10px", boxShadow: `0 4px 15px ${color}44` }}>
                <Icon size={20} color="white" />
              </div>
            </div>
            <div style={{ marginTop: "16px", display: "flex", alignItems: "center", gap: "4px" }}>
              <ArrowUpRight size={12} color={color} />
              <span style={{ fontSize: "11px", color: color }}>Active</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Posts */}
      <div style={{
        background: "linear-gradient(135deg, #141929, #111827)",
        borderRadius: "24px", padding: "28px",
        border: "1px solid #ffffff08",
        animation: "fadeInUp 0.6s ease 0.3s both"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "700", display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ background: "linear-gradient(135deg, #6366f122, #8b5cf622)", borderRadius: "8px", padding: "6px" }}>
              <TrendingUp size={16} color="#6366f1" />
            </div>
            Recent Posts
          </h3>
          <span style={{
            fontSize: "12px", color: "#6366f1", background: "#6366f111",
            padding: "4px 14px", borderRadius: "20px", border: "1px solid #6366f133"
          }}>{posts.length} total</span>
        </div>

        {posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "56px", color: "#64748b" }}>
            <div style={{ fontSize: "56px", marginBottom: "16px", filter: "grayscale(0.3)" }}>📭</div>
            <p style={{ fontSize: "17px", fontWeight: "600", marginBottom: "6px", color: "#94a3b8" }}>No posts yet!</p>
            <p style={{ fontSize: "13px" }}>Create your first post to get started.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {posts.slice(-5).reverse().map((post, i) => (
              <div key={post.id} className="post-row" style={{
                background: "#ffffff05", borderRadius: "14px", padding: "16px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                border: "1px solid #ffffff06",
                animation: `fadeInCard 0.4s ease ${i * 0.08}s both`
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{
                    width: "42px", height: "42px", borderRadius: "12px",
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "18px", flexShrink: 0,
                    boxShadow: "0 4px 12px #6366f144"
                  }}>
                    {post.platform === "Twitter/X" ? "𝕏" : post.platform === "Instagram" ? "📸" : post.platform === "Facebook" ? "👤" : "💼"}
                  </div>
                  <div>
                    <p style={{ fontSize: "14px", color: "#e2e8f0", marginBottom: "3px", fontWeight: "500" }}>
                      {post.content?.slice(0, 55)}{post.content?.length > 55 ? "..." : ""}
                    </p>
                    <p style={{ fontSize: "12px", color: "#475569" }}>{post.platform} • {post.date}</p>
                  </div>
                </div>
                <span style={{
                  padding: "5px 14px", borderRadius: "20px", fontSize: "11px", fontWeight: "600", whiteSpace: "nowrap",
                  background: post.status === "scheduled" ? "#f59e0b15" : post.status === "posted" ? "#10b98115" : "#a78bfa15",
                  color: post.status === "scheduled" ? "#f59e0b" : post.status === "posted" ? "#10b981" : "#a78bfa",
                  border: `1px solid ${post.status === "scheduled" ? "#f59e0b33" : post.status === "posted" ? "#10b98133" : "#a78bfa33"}`
                }}>{post.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}