import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import CreatePost from "./components/CreatePost";
import ScheduledPosts from "./components/ScheduledPosts";
import Calendar from "./components/Calendar";
import Login from "./components/Login";

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("pf_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [activePage, setActivePage] = useState("dashboard");
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem("posts");
    return saved ? JSON.parse(saved) : [];
  });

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

  const handleLogout = () => {
    localStorage.removeItem("pf_user");
    setUser(null);
  };

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#080c1a" }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout} user={user} />
      <main style={{ flex: 1, padding: "32px", overflowY: "auto" }}>
        {activePage === "dashboard" && <Dashboard posts={posts} />}
        {activePage === "create" && <CreatePost addPost={addPost} />}
        {activePage === "scheduled" && <ScheduledPosts posts={posts} deletePost={deletePost} />}
        {activePage === "calendar" && <Calendar posts={posts} />}
      </main>
    </div>
  );
}