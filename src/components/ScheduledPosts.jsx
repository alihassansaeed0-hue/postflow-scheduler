import { Trash2 } from "lucide-react";

const platformColors = {
  "Twitter/X": "#1d9bf0",
  "Instagram": "#e1306c",
  "Facebook": "#1877f2",
  "LinkedIn": "#0a66c2",
};

export default function ScheduledPosts({ posts, deletePost }) {
  return (
    <div>
      <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "24px" }}>
        Scheduled Posts ({posts.length})
      </h2>
      {posts.length === 0 ? (
        <div style={{
          background: "#1e293b", borderRadius: "12px", padding: "60px",
          textAlign: "center", color: "#64748b"
        }}>
          <p style={{ fontSize: "18px", marginBottom: "8px" }}>📭 Koi post nahi hai</p>
          <p style={{ fontSize: "14px" }}>Create Post se naya post banao!</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {posts.map(post => (
            <div key={post.id} style={{
              background: "#1e293b", borderRadius: "12px", padding: "20px",
              display: "flex", justifyContent: "space-between", alignItems: "center",
              borderLeft: `4px solid ${platformColors[post.platform] || "#6366f1"}`
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                  <span style={{
                    padding: "3px 10px", borderRadius: "20px", fontSize: "12px",
                    background: platformColors[post.platform] + "22",
                    color: platformColors[post.platform] || "#6366f1",
                    fontWeight: "600"
                  }}>{post.platform}</span>
                  <span style={{
                    padding: "3px 10px", borderRadius: "20px", fontSize: "12px",
                    background: post.status === "scheduled" ? "#f59e0b22" : post.status === "posted" ? "#10b98122" : "#64748b22",
                    color: post.status === "scheduled" ? "#f59e0b" : post.status === "posted" ? "#10b981" : "#94a3b8"
                  }}>{post.status}</span>
                </div>
                <p style={{ fontSize: "14px", color: "#e2e8f0", marginBottom: "6px" }}>
                  {post.content}
                </p>
                <p style={{ fontSize: "12px", color: "#64748b" }}>📅 {post.date}</p>
              </div>
              <button onClick={() => deletePost(post.id)} style={{
                background: "#ef444422", color: "#ef4444", border: "none",
                borderRadius: "8px", padding: "8px", cursor: "pointer", marginLeft: "16px"
              }}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}