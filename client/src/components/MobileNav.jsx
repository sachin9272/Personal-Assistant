import React from "react";
import { LayoutDashboard, CheckSquare, Code2, Briefcase, Menu } from "lucide-react";

export default function MobileNav({ activeTab, setActiveTab, onOpenMenu }) {
  const tabs = [
    { id: "dashboard", label: "Home", icon: LayoutDashboard },
    { id: "tasks", label: "Tasks", icon: CheckSquare },
    { id: "dsa", label: "DSA", icon: Code2 },
    { id: "jobs", label: "Jobs", icon: Briefcase },
  ];

  return (
    <nav className="mobile-bottom-nav">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`mobile-nav-item ${isActive ? "active" : ""}`}
          >
            <Icon size={20} />
            <span>{tab.label}</span>
          </button>
        );
      })}

      <button onClick={onOpenMenu} className="mobile-nav-item">
        <Menu size={20} />
        <span>Menu</span>
      </button>
    </nav>
  );
}
