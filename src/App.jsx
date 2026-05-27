import { useState, useEffect } from "react";
import { auth, signInWithGoogle, logOut } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import CreatePost from "./components/CreatePost";
import ScheduledPosts from "./components/ScheduledPosts";
import Calendar from "./components/Calendar";
import { LogOut, Chrome } from "lucide-react";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState("dashboard");
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem("posts");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  const addPost = (post) => {
    const newPosts = [...posts, { ...post, id: Date.now() }];
    setPosts(newPosts);
    localStorage.setItem("posts", JSON.stringify(newPosts));
  };

  const deletePost = (id) => {
    const newPosts = posts.filter((p) => p.id !== id);
    setPosts(newPosts);
    localStorage.setItem("posts", JSON.stringify(newPosts));
  };

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "#0f172a" }}>
      <div style={{ color: "#6366f1", fontSize: "18px" }}>Loading...</div>
    </div>
  );

  if (!user) return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      minHeight: "100vh", background: "linear-gradient(135deg, #0a0a1a, #0d1117)"
    }}>
      <div style={{ textAlign: "center", padding: "48px", background: "#1e293b", borderRadius: "24px", border: "1px solid #ffffff0a", maxWidth: "400px", width: "100%" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚡</div>
        <h1 style={{ fontSize: "32px", fontWeight: "800", background: "linear-gradient(135deg, #6366f1, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "8px" }}>PostFlow</h1>
        <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "14px" }}>AI Social Media Scheduler</p>
        <button onClick={signInWithGoogle} style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: "12px",
          width: "100%", padding: "14px 24px", borderRadius: "12px", border: "none",
          background: "white", color: "#1f2937", fontSize: "15px", fontWeight: "600",
          cursor: "pointer"
        }}>
          <img src="https://www.google.com/favicon.ico" width="20" height="20" />
          Sign in with Google
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0f172a" }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main style={{ flex: 1, padding: "32px", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "24px", alignItems: "center", gap: "12px" }}>
          <img src={user.photoURL} style={{ width: "36px", height: "36px", borderRadius: "50%" }} />
          <span style={{ color: "#94a3b8", fontSize: "14px" }}>{user.displayName}</span>
          <button onClick={logOut} style={{
            display: "flex", alignItems: "center", gap: "6px",
            background: "#ef444422", color: "#ef4444", border: "1px solid #ef444433",
            borderRadius: "8px", padding: "8px 14px", cursor: "pointer", fontSize: "13px"
          }}>
            <LogOut size={14} /> Logout
          </button>
        </div>
        {activePage === "dashboard" && <Dashboard posts={posts} />}
        {activePage === "create" && <CreatePost addPost={addPost} />}
        {activePage === "scheduled" && <ScheduledPosts posts={posts} deletePost={deletePost} />}
        {activePage === "calendar" && <Calendar posts={posts} />}
      </main>
    </div>
  );
}