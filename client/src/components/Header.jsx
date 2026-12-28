import React, { useState, useEffect } from "react";
import { Plus, Calendar, CheckCircle2, Menu } from "lucide-react";

export default function Header({ onQuickLog, onOpenMenu, streak = 18, performanceScore = 92 }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = time.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <header
      className="app-header"
      style={{
        padding: "0.85rem 1.5rem",
        borderBottom: "1px solid var(--border-color)",
        background: "var(--bg-header)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 30,
      }}
    >
      {/* Left: Mobile Menu Trigger + Date & Clock */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <button
          onClick={onOpenMenu}
          className="mobile-menu-btn"
          style={{
            background: "#1e2433",
            border: "1px solid var(--border-color)",
            color: "#e2e8f0",
            borderRadius: "6px",
            padding: "0.4rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          title="Open Menu"
        >
          <Menu size={16} />
        </button>

        <div className="header-clock" style={{ display: "flex", alignItems: "center", gap: "0.45rem", color: "var(--text-secondary)", fontSize: "0.82rem" }}>
          <Calendar size={14} color="var(--text-muted)" />
          <span>{formattedDate}</span>
          <span style={{ color: "var(--border-color)" }}>•</span>
          <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-primary)", fontWeight: 500 }}>{formattedTime}</span>
        </div>
      </div>

      {/* Right: Quick stats & Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
        {/* Streak Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.35rem",
            background: "rgba(245, 158, 11, 0.08)",
            border: "1px solid rgba(245, 158, 11, 0.2)",
            padding: "0.25rem 0.55rem",
            borderRadius: "4px",
            fontSize: "0.74rem",
            fontWeight: 500,
            color: "#fbbf24",
          }}
        >
          <span>{streak} Day Streak</span>
        </div>

        {/* Completion Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.35rem",
            background: "rgba(16, 185, 129, 0.08)",
            border: "1px solid rgba(16, 185, 129, 0.2)",
            padding: "0.25rem 0.55rem",
            borderRadius: "4px",
            fontSize: "0.74rem",
            fontWeight: 500,
            color: "#34d399",
          }}
        >
          <CheckCircle2 size={13} color="#10b981" />
          <span>{performanceScore}% Completion</span>
        </div>

        {/* Quick Action Button */}
        <button
          onClick={onQuickLog}
          className="btn-primary"
          style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}
        >
          <Plus size={14} />
          <span>New Entry</span>
        </button>
      </div>
    </header>
  );
}
