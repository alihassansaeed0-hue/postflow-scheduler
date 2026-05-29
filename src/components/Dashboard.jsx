import { FileText, Clock, CheckCircle, Edit3, TrendingUp, Zap } from "lucide-react";

export default function Dashboard({ posts }) {
  const scheduled = posts.filter(p => p.status === "scheduled").length;
  const posted = posts.filter(p => p.status === "posted").length;
  const drafts = posts.filter(p => p.status === "draft").length;

  const cards = [
    { label: "Total Posts", value: posts.length, icon: FileText, color: "#c084fc", bg: "linear-gradient(135deg, #9333ea22, #7c3aed11)" },
    { label: "Scheduled", value: scheduled, icon: Clock, color: "#e879f9", bg: "linear-gradient(135deg, #e879f922, #d946ef11)" },
    { label: "Posted", value: posted, icon: CheckCircle, color: "#a78bfa", bg: "linear-gradient(135deg, #a78bfa22, #8b5cf611)" },
    { label: "Drafts", value: drafts, icon: Edit3, color: "#f0abfc", bg: "linear-gradient(135deg, #f0abfc22, #e879f911)" },
  ];

  return (
    <div style={{ animation: "fade-up 0.5s ease-out" }}>
      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
          <div style={{
            background: "linear-gradient(135deg, #9333ea, #7c3aed)",
            borderRadius: "12px", padding: "8px",
            boxShadow: "0 0 20px #9333ea66"
          }}>
            <Zap size={20} color="white" />
          </div>
          <h2 style={{
            fontSize: "28px", fontWeight: "800",
            background: "linear-gradient(135deg, #c084fc, #e879f9, #f0abfc)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            Welcome Back! 👋
          </h2>
        </div>
        <p style={{ color: "#6b21a8", fontSize: "14px", marginLeft: "44px" }}>Your cyber dashboard is ready.</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
        {cards.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} style={{
            background: bg, borderRadius: "16px", padding: "24px",
            border: `1px solid ${color}33`,
            transition: "transform 0.2s, box-shadow 0.2s",
            cursor: "default", position: "relative", overflow: "hidden"
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 40px ${color}22`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ fontSize: "40px", fontWeight: "800", color: color, marginBottom: "4px", textShadow: `0 0 20px ${color}` }}>{value}</p>
                <p style={{ fontSize: "13px", color: "#9ca3af" }}>{label}</p>
              </div>
              <div style={{ background: color + "22", borderRadius: "12px", padding: "10px", border: `1px solid ${color}33` }}>
                <Icon size={22} color={color} />
              </div>
            </div>
            <div style={{ position: "absolute", bottom: "-30px", right: "-30px", width: "100px", height: "100px", borderRadius: "50%", background: color + "0a" }} />
          </div>
        ))}
      </div>

      {/* Recent Posts */}
      <div style={{
        background: "linear-gradient(135deg, #0d0015, #080010)",
        borderRadius: "20px", padding: "24px",
        border: "1px solid #9333ea22",
        boxShadow: "0 0 30px #9333ea0a"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px", color: "#c084fc" }}>
            <TrendingUp size={18} color="#9333ea" /> Recent Posts
          </h3>
          <span style={{ fontSize: "12px", color: "#7c3aed", background: "#9333ea11", padding: "4px 12px", borderRadius: "20px", border: "1px solid #9333ea33" }}>
            {posts.length} total
          </span>
        </div>

        {posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px", color: "#6b21a8" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px", animation: "float 3s ease-in-out infinite" }}>📭</div>
            <p style={{ fontSize: "16px", fontWeight: "600", marginBottom: "4px", color: "#9333ea" }}>No posts yet!</p>
            <p style={{ fontSize: "13px" }}>Create your first cyber post!</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {posts.slice(-5).reverse().map(post => (
              <div key={post.id} style={{
                background: "#9333ea0a", borderRadius: "12px", padding: "16px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                border: "1px solid #9333ea22", transition: "all 0.2s"
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "#9333ea15"; e.currentTarget.style.borderColor = "#9333ea44"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#9333ea0a"; e.currentTarget.style.borderColor = "#9333ea22"; }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{
                    width: "40px", height: "40px", borderRadius: "10px",
                    background: "linear-gradient(135deg, #9333ea, #7c3aed)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "16px", boxShadow: "0 0 15px #9333ea44"
                  }}>
                    {post.platform === "Twitter/X" ? "𝕏" : post.platform === "Instagram" ? "📸" : post.platform === "Facebook" ? "👤" : "💼"}
                  </div>
                  <div>
                    <p style={{ fontSize: "14px", color: "#e2e8f0", marginBottom: "3px" }}>
                      {post.content?.slice(0, 60)}{post.content?.length > 60 ? "..." : ""}
                    </p>
                    <p style={{ fontSize: "12px", color: "#7c3aed" }}>{post.platform} • {post.date}</p>
                  </div>
                </div>
                <span style={{
                  padding: "4px 12px", borderRadius: "20px", fontSize: "11px", fontWeight: "600",
                  background: "#9333ea22", color: "#c084fc", border: "1px solid #9333ea44"
                }}>{post.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}