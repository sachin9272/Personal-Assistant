import React from "react";
import {
  LayoutDashboard,
  Code2,
  Briefcase,
  Wallet,
  BookOpen,
  Dumbbell,
  CheckCircle2,
  Bookmark,
  Mail,
  User,
  X,
  Compass,
  CheckSquare,
  Building2,
} from "lucide-react";

export default function Sidebar({ activeTab, setActiveTab, isMobileOpen, onCloseMobile }) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "tasks", label: "Daily Tasks", icon: CheckSquare },
    { id: "dsa", label: "DSA Practice", icon: Code2 },
    { id: "jobs", label: "Job Applications", icon: Briefcase },
    { id: "interviews", label: "Interview Archive", icon: Building2 },
    { id: "outreach", label: "Outreach & Mail", icon: Mail },
    { id: "finance", label: "Finance & Budget", icon: Wallet },
    { id: "study", label: "Study Planner", icon: BookOpen },
    { id: "fitness", label: "Fitness & Health", icon: Dumbbell },
    { id: "habits", label: "Daily Habits", icon: CheckCircle2 },
    { id: "resources", label: "Knowledge Vault", icon: Bookmark },
  ];

  const handleSelect = (id) => {
    setActiveTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Backdrop for mobile */}
      {isMobileOpen && <div className="sidebar-backdrop" onClick={onCloseMobile} />}

      <aside
        className={`desktop-sidebar ${isMobileOpen ? "mobile-open" : ""}`}
        style={{
          width: "240px",
          minWidth: "240px",
          background: "var(--bg-sidebar)",
          borderRight: "1px solid var(--border-color)",
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          position: "sticky",
          top: 0,
        }}
      >
        {/* Brand Header */}
        <div style={{ padding: "1.1rem 1.25rem", borderBottom: "1px solid var(--border-color)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <div style={{ width: "28px", height: "28px", borderRadius: "6px", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
              <Compass size={16} />
            </div>
            <div>
              <div style={{ fontSize: "0.92rem", fontWeight: 600, color: "var(--text-primary)" }}>
                Personal Workspace
              </div>
              <div style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>
                Productivity & Career
              </div>
            </div>
          </div>

          <button
            onClick={onCloseMobile}
            className="mobile-menu-btn"
            style={{
              background: "transparent",
              border: "none",
              color: "var(--text-muted)",
              cursor: "pointer",
              padding: "0.3rem",
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Items */}
        <nav style={{ padding: "0.85rem 0.65rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.2rem", overflowY: "auto" }}>
          <div style={{ fontSize: "0.65rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", padding: "0.4rem 0.6rem" }}>
            Navigation
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.65rem",
                  padding: "0.55rem 0.75rem",
                  borderRadius: "6px",
                  border: "none",
                  background: isActive ? "rgba(37, 99, 235, 0.12)" : "transparent",
                  color: isActive ? "#60a5fa" : "var(--text-secondary)",
                  fontWeight: isActive ? 600 : 400,
                  fontSize: "0.84rem",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "background-color 0.12s ease, color 0.12s ease",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "#ffffff";
                    e.currentTarget.style.background = "#181d2a";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = "var(--text-secondary)";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                <Icon size={16} color={isActive ? "#3b82f6" : "var(--text-muted)"} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Profile Footer */}
        <div style={{ padding: "0.9rem 1.1rem", borderTop: "1px solid var(--border-color)", background: "#10131d" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: "0.75rem", color: "#ffffff" }}>
              <User size={14} />
            </div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 500, color: "var(--text-primary)", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                My Account
              </div>
              <div style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>
                Synced & Ready
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
