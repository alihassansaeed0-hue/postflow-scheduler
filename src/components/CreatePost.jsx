import { useState } from "react";
import { Send, Sparkles } from "lucide-react";

const platforms = ["Twitter/X", "Instagram", "Facebook", "LinkedIn"];

export default function CreatePost({ addPost }) {
  const [content, setContent] = useState("");
  const [platform, setPlatform] = useState("Twitter/X");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("scheduled");
  const [saved, setSaved] = useState(false);

  const handleSubmit = () => {
    if (!content || !date) return alert("Content aur date zaroor bharein!");
    addPost({ content, platform, date, status });
    setContent("");
    setDate("");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const generateCaption = () => {
    const captions = [
      "🚀 Exciting things are coming your way! Stay tuned for updates.",
      "💡 Innovation is our middle name. Here's what we've been working on!",
      "🌟 Big news dropping soon! Follow us to be the first to know.",
      "🔥 We're just getting started. The best is yet to come!",
      "✨ Creating magic one post at a time. Are you ready?",
    ];
    setContent(captions[Math.floor(Math.random() * captions.length)]);
  };

  return (
    <div>
      <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "24px" }}>Create Post</h2>
      <div style={{ background: "#1e293b", borderRadius: "16px", padding: "28px", maxWidth: "700px" }}>

        {/* Platform Selector */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "8px", display: "block" }}>Platform</label>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {platforms.map(p => (
              <button key={p} onClick={() => setPlatform(p)} style={{
                padding: "8px 16px", borderRadius: "20px", border: "2px solid",
                borderColor: platform === p ? "#6366f1" : "#334155",
                background: platform === p ? "#6366f122" : "transparent",
                color: platform === p ? "#6366f1" : "#94a3b8",
                cursor: "pointer", fontSize: "13px", fontWeight: "500"
              }}>{p}</button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "8px", display: "block" }}>Post Content</label>
          <textarea value={content} onChange={e => setContent(e.target.value)}
            placeholder="Apna post likho..."
            style={{
              width: "100%", minHeight: "140px", background: "#0f172a",
              border: "1px solid #334155", borderRadius: "10px", padding: "14px",
              color: "#f1f5f9", fontSize: "14px", resize: "vertical", outline: "none"
            }} />
          <button onClick={generateCaption} style={{
            marginTop: "8px", display: "flex", alignItems: "center", gap: "6px",
            background: "#6366f122", color: "#6366f1", border: "1px solid #6366f144",
            borderRadius: "8px", padding: "8px 14px", cursor: "pointer", fontSize: "13px"
          }}>
            <Sparkles size={14} /> AI Caption Generate Karo
          </button>
        </div>

        {/* Date & Status */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
          <div>
            <label style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "8px", display: "block" }}>Schedule Date & Time</label>
            <input type="datetime-local" value={date} onChange={e => setDate(e.target.value)}
              style={{
                width: "100%", background: "#0f172a", border: "1px solid #334155",
                borderRadius: "10px", padding: "10px 14px", color: "#f1f5f9",
                fontSize: "14px", outline: "none"
              }} />
          </div>
          <div>
            <label style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "8px", display: "block" }}>Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)}
              style={{
                width: "100%", background: "#0f172a", border: "1px solid #334155",
                borderRadius: "10px", padding: "10px 14px", color: "#f1f5f9",
                fontSize: "14px", outline: "none"
              }}>
              <option value="scheduled">Scheduled</option>
              <option value="draft">Draft</option>
              <option value="posted">Posted</option>
            </select>
          </div>
        </div>

        {/* Submit */}
        <button onClick={handleSubmit} style={{
          display: "flex", alignItems: "center", gap: "8px",
          background: "#6366f1", color: "#fff", border: "none",
          borderRadius: "10px", padding: "12px 24px", cursor: "pointer",
          fontSize: "15px", fontWeight: "600"
        }}>
          <Send size={16} />
          {saved ? "✅ Post Saved!" : "Schedule Post"}
        </button>
      </div>
    </div>
  );
}