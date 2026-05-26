import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const platformColors = {
  "Twitter/X": "#1d9bf0",
  "Instagram": "#e1306c",
  "Facebook": "#1877f2",
  "LinkedIn": "#0a66c2",
};

export default function Calendar({ posts }) {
  const [current, setCurrent] = useState(new Date());

  const year = current.getFullYear();
  const month = current.getMonth();

  const monthNames = ["January","February","March","April","May","June",
    "July","August","September","October","November","December"];
  const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrent(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrent(new Date(year, month + 1, 1));

  const getPostsForDay = (day) => {
    return posts.filter(post => {
      if (!post.date) return false;
      const d = new Date(post.date);
      return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
    });
  };

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let i = 1; i <= daysInMonth; i++) cells.push(i);

  return (
    <div>
      <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "24px" }}>Calendar</h2>
      <div style={{ background: "#1e293b", borderRadius: "16px", padding: "24px", maxWidth: "800px" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <button onClick={prevMonth} style={{
            background: "#0f172a", border: "none", color: "#94a3b8",
            borderRadius: "8px", padding: "8px", cursor: "pointer"
          }}><ChevronLeft size={20} /></button>
          <h3 style={{ fontSize: "18px", fontWeight: "600" }}>
            {monthNames[month]} {year}
          </h3>
          <button onClick={nextMonth} style={{
            background: "#0f172a", border: "none", color: "#94a3b8",
            borderRadius: "8px", padding: "8px", cursor: "pointer"
          }}><ChevronRight size={20} /></button>
        </div>

        {/* Day Names */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px", marginBottom: "8px" }}>
          {dayNames.map(d => (
            <div key={d} style={{ textAlign: "center", fontSize: "12px", color: "#64748b", padding: "8px 0", fontWeight: "600" }}>
              {d}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" }}>
          {cells.map((day, i) => {
            const dayPosts = day ? getPostsForDay(day) : [];
            const isToday = day && new Date().getDate() === day &&
              new Date().getMonth() === month && new Date().getFullYear() === year;

            return (
              <div key={i} style={{
                minHeight: "70px", background: day ? "#0f172a" : "transparent",
                borderRadius: "8px", padding: "6px",
                border: isToday ? "2px solid #6366f1" : "2px solid transparent"
              }}>
                {day && (
                  <>
                    <p style={{
                      fontSize: "13px", fontWeight: isToday ? "700" : "400",
                      color: isToday ? "#6366f1" : "#94a3b8", marginBottom: "4px"
                    }}>{day}</p>
                    {dayPosts.map(post => (
                      <div key={post.id} style={{
                        fontSize: "10px", padding: "2px 5px", borderRadius: "4px",
                        marginBottom: "2px", overflow: "hidden", whiteSpace: "nowrap",
                        textOverflow: "ellipsis",
                        background: (platformColors[post.platform] || "#6366f1") + "33",
                        color: platformColors[post.platform] || "#6366f1"
                      }}>
                        {post.platform}
                      </div>
                    ))}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}