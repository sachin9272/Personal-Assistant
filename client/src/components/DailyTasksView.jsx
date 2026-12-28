import React, { useState } from "react";
import {
  CheckSquare,
  Plus,
  Calendar,
  Clock,
  Trash2,
  Sparkles,
  CheckCircle2,
  Circle,
  Filter,
  ArrowRight,
  Sun,
  Flame,
} from "lucide-react";

export default function DailyTasksView({
  tasks = [],
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onBulkAddTasks,
}) {
  const todayStr = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [quickInput, setQuickInput] = useState("");
  const [quickPriority, setQuickPriority] = useState("high");
  const [quickCategory, setQuickCategory] = useState("Work");
  const [quickTime, setQuickTime] = useState("45m");

  const [activeFilter, setActiveFilter] = useState("all"); // all, pending, completed
  const [isMorningModalOpen, setIsMorningModalOpen] = useState(false);

  // Morning planning slots state
  const [morningSlots, setMorningSlots] = useState([
    { title: "", category: "DSA", priority: "high", timeEstimate: "1h 30m" },
    { title: "", category: "Outreach", priority: "high", timeEstimate: "45m" },
    { title: "", category: "Study", priority: "medium", timeEstimate: "1h" },
    { title: "", category: "Fitness", priority: "medium", timeEstimate: "1h" },
    { title: "", category: "Work", priority: "low", timeEstimate: "30m" },
  ]);

  const categories = ["Work", "DSA", "Study", "Outreach", "Fitness", "Personal"];

  // Filter tasks for the selected date
  const dateTasks = tasks.filter((t) => t.date === selectedDate);
  const completedCount = dateTasks.filter((t) => t.completed).length;
  const totalCount = dateTasks.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const filteredTasks = dateTasks.filter((t) => {
    if (activeFilter === "pending") return !t.completed;
    if (activeFilter === "completed") return t.completed;
    return true;
  });

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!quickInput.trim()) return;
    onAddTask({
      title: quickInput.trim(),
      date: selectedDate,
      priority: quickPriority,
      category: quickCategory,
      timeEstimate: quickTime,
      completed: false,
    });
    setQuickInput("");
  };

  const handleMorningPlanSubmit = (e) => {
    e.preventDefault();
    const validTasks = morningSlots
      .filter((s) => s.title.trim())
      .map((s, idx) => ({
        title: s.title.trim(),
        category: s.category,
        priority: s.priority,
        timeEstimate: s.timeEstimate,
        date: selectedDate,
        order: idx + 1,
      }));

    if (validTasks.length > 0) {
      onBulkAddTasks(validTasks);
      setIsMorningModalOpen(false);
      setMorningSlots([
        { title: "", category: "DSA", priority: "high", timeEstimate: "1h 30m" },
        { title: "", category: "Outreach", priority: "high", timeEstimate: "45m" },
        { title: "", category: "Study", priority: "medium", timeEstimate: "1h" },
        { title: "", category: "Fitness", priority: "medium", timeEstimate: "1h" },
        { title: "", category: "Work", priority: "low", timeEstimate: "30m" },
      ]);
    }
  };

  const getPriorityBadge = (priority) => {
    if (priority === "high") {
      return (
        <span
          style={{
            fontSize: "0.7rem",
            fontWeight: 600,
            padding: "0.2rem 0.5rem",
            borderRadius: "4px",
            background: "rgba(239, 68, 68, 0.12)",
            color: "#f87171",
            border: "1px solid rgba(239, 68, 68, 0.25)",
          }}
        >
          High Priority
        </span>
      );
    }
    if (priority === "medium") {
      return (
        <span
          style={{
            fontSize: "0.7rem",
            fontWeight: 600,
            padding: "0.2rem 0.5rem",
            borderRadius: "4px",
            background: "rgba(245, 158, 11, 0.12)",
            color: "#fbbf24",
            border: "1px solid rgba(245, 158, 11, 0.25)",
          }}
        >
          Medium
        </span>
      );
    }
    return (
      <span
        style={{
          fontSize: "0.7rem",
          fontWeight: 600,
          padding: "0.2rem 0.5rem",
          borderRadius: "4px",
          background: "rgba(100, 116, 139, 0.15)",
          color: "#94a3b8",
          border: "1px solid rgba(100, 116, 139, 0.25)",
        }}
      >
        Low
      </span>
    );
  };

  return (
    <div className="view-container" style={{ padding: "1.75rem 2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
            <Sun size={18} color="#f59e0b" />
            <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Daily Planner & Work Tracker</h1>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Plan your key objectives every morning and track execution milestones through the day.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
          <button
            onClick={() => setIsMorningModalOpen(true)}
            className="btn-secondary"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
          >
            <Sparkles size={15} color="#f59e0b" /> Morning Planning (3-5 Targets)
          </button>
        </div>
      </div>

      {/* Progress & Date Switcher Card */}
      <div
        className="glass-card"
        style={{
          padding: "1.25rem 1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.25rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.2rem" }}>Selected Date</div>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="form-input"
              style={{ padding: "0.4rem 0.6rem", fontSize: "0.85rem", width: "160px" }}
            />
          </div>

          <div style={{ borderLeft: "1px solid var(--border-color)", paddingLeft: "1.25rem" }}>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.2rem" }}>Daily Progress</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem" }}>
              <span style={{ fontSize: "1.4rem", fontWeight: 700, color: progressPct === 100 && totalCount > 0 ? "var(--success)" : "var(--text-primary)" }}>
                {completedCount} of {totalCount}
              </span>
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>done ({progressPct}%)</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ minWidth: "200px", flex: 1, maxWidth: "340px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.74rem", marginBottom: "0.3rem" }}>
            <span style={{ color: "var(--text-muted)" }}>Completion</span>
            <span style={{ fontWeight: 600, color: "var(--primary)" }}>{progressPct}%</span>
          </div>
          <div className="progress-bar-bg" style={{ height: "7px" }}>
            <div
              className="progress-bar-fill"
              style={{
                width: `${progressPct}%`,
                background: progressPct === 100 && totalCount > 0 ? "var(--success)" : "var(--primary)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Quick Add Bar */}
      <form
        onSubmit={handleQuickAdd}
        className="glass-card"
        style={{
          padding: "0.85rem 1.25rem",
          display: "flex",
          gap: "0.75rem",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Add a task for today (e.g. Revise Graph BFS, Draft cold outreach)..."
          value={quickInput}
          onChange={(e) => setQuickInput(e.target.value)}
          className="form-input"
          style={{ flex: 1, minWidth: "220px", padding: "0.5rem 0.75rem" }}
        />

        <select
          value={quickCategory}
          onChange={(e) => setQuickCategory(e.target.value)}
          className="form-select"
          style={{ width: "120px", padding: "0.5rem" }}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={quickPriority}
          onChange={(e) => setQuickPriority(e.target.value)}
          className="form-select"
          style={{ width: "110px", padding: "0.5rem" }}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select
          value={quickTime}
          onChange={(e) => setQuickTime(e.target.value)}
          className="form-select"
          style={{ width: "95px", padding: "0.5rem" }}
        >
          <option value="15m">15m</option>
          <option value="30m">30m</option>
          <option value="45m">45m</option>
          <option value="1h">1h</option>
          <option value="1h 30m">1.5h</option>
          <option value="2h">2h</option>
        </select>

        <button type="submit" className="btn-primary" style={{ padding: "0.5rem 1rem" }}>
          <Plus size={15} /> Add Task
        </button>
      </form>

      {/* Filter Tabs */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            onClick={() => setActiveFilter("all")}
            className="btn-secondary"
            style={{
              padding: "0.35rem 0.75rem",
              fontSize: "0.8rem",
              background: activeFilter === "all" ? "var(--primary)" : "transparent",
              color: activeFilter === "all" ? "#fff" : "var(--text-secondary)",
              borderColor: activeFilter === "all" ? "var(--primary)" : "var(--border-color)",
            }}
          >
            All ({totalCount})
          </button>
          <button
            onClick={() => setActiveFilter("pending")}
            className="btn-secondary"
            style={{
              padding: "0.35rem 0.75rem",
              fontSize: "0.8rem",
              background: activeFilter === "pending" ? "var(--primary)" : "transparent",
              color: activeFilter === "pending" ? "#fff" : "var(--text-secondary)",
              borderColor: activeFilter === "pending" ? "var(--primary)" : "var(--border-color)",
            }}
          >
            Pending ({totalCount - completedCount})
          </button>
          <button
            onClick={() => setActiveFilter("completed")}
            className="btn-secondary"
            style={{
              padding: "0.35rem 0.75rem",
              fontSize: "0.8rem",
              background: activeFilter === "completed" ? "var(--primary)" : "transparent",
              color: activeFilter === "completed" ? "#fff" : "var(--text-secondary)",
              borderColor: activeFilter === "completed" ? "var(--primary)" : "var(--border-color)",
            }}
          >
            Completed ({completedCount})
          </button>
        </div>

        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
          Click checkbox to mark done throughout the day
        </div>
      </div>

      {/* Task List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <div
              key={task._id}
              className="glass-card"
              style={{
                padding: "0.85rem 1.15rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                background: task.completed ? "rgba(16, 185, 129, 0.04)" : "var(--bg-card)",
                borderColor: task.completed ? "rgba(16, 185, 129, 0.2)" : "var(--border-color)",
                transition: "background-color 0.15s ease, border-color 0.15s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", flex: 1 }}>
                <button
                  onClick={() => onToggleTask(task._id, !task.completed)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    display: "flex",
                    alignItems: "center",
                    color: task.completed ? "var(--success)" : "var(--text-muted)",
                  }}
                  title={task.completed ? "Mark as pending" : "Mark as done"}
                >
                  {task.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                </button>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: "0.88rem",
                      fontWeight: 500,
                      color: task.completed ? "var(--text-muted)" : "var(--text-primary)",
                      textDecoration: task.completed ? "line-through" : "none",
                    }}
                  >
                    {task.title}
                  </div>
                  {task.notes && (
                    <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                      {task.notes}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span
                  style={{
                    fontSize: "0.72rem",
                    padding: "0.2rem 0.5rem",
                    borderRadius: "4px",
                    background: "rgba(59, 130, 246, 0.1)",
                    color: "#60a5fa",
                    border: "1px solid rgba(59, 130, 246, 0.2)",
                  }}
                >
                  {task.category}
                </span>

                {task.timeEstimate && (
                  <span
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--text-muted)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.25rem",
                    }}
                  >
                    <Clock size={12} /> {task.timeEstimate}
                  </span>
                )}

                {getPriorityBadge(task.priority)}

                <button
                  onClick={() => onDeleteTask(task._id)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--text-muted)",
                    cursor: "pointer",
                    padding: "0.3rem",
                  }}
                  title="Delete task"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div
            className="glass-card"
            style={{
              padding: "2.5rem 1.5rem",
              textAlign: "center",
              color: "var(--text-muted)",
            }}
          >
            <CheckSquare size={32} style={{ margin: "0 auto 0.75rem", opacity: 0.4 }} />
            <div style={{ fontSize: "0.92rem", fontWeight: 500, marginBottom: "0.25rem" }}>
              No tasks found for this view
            </div>
            <div style={{ fontSize: "0.8rem", maxWidth: "340px", margin: "0 auto" }}>
              Add individual tasks above or use the Morning Planning wizard to set your top objectives.
            </div>
          </div>
        )}
      </div>

      {/* Morning Planning Guided Modal */}
      {isMorningModalOpen && (
        <div className="modal-overlay" onClick={() => setIsMorningModalOpen(false)}>
          <div
            className="glass-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "600px",
              padding: "1.75rem",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
              <Sun size={20} color="#f59e0b" />
              <h2 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Morning Intentions & Plan</h2>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.84rem", marginBottom: "1.25rem" }}>
              Set your 3-5 core objectives for {selectedDate}. Win the morning to win the day.
            </p>

            <form onSubmit={handleMorningPlanSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {morningSlots.map((slot, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "0.75rem",
                    borderRadius: "6px",
                    background: "#131722",
                    border: "1px solid var(--border-color)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.75rem", fontWeight: 600, color: idx < 2 ? "#f87171" : "var(--text-muted)" }}>
                      Target #{idx + 1} {idx === 0 && "(Most Critical)"}
                    </span>
                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      <select
                        value={slot.category}
                        onChange={(e) => {
                          const updated = [...morningSlots];
                          updated[idx].category = e.target.value;
                          setMorningSlots(updated);
                        }}
                        className="form-select"
                        style={{ padding: "0.25rem 0.5rem", fontSize: "0.72rem" }}
                      >
                        {categories.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>

                      <select
                        value={slot.timeEstimate}
                        onChange={(e) => {
                          const updated = [...morningSlots];
                          updated[idx].timeEstimate = e.target.value;
                          setMorningSlots(updated);
                        }}
                        className="form-select"
                        style={{ padding: "0.25rem 0.5rem", fontSize: "0.72rem" }}
                      >
                        <option value="30m">30m</option>
                        <option value="45m">45m</option>
                        <option value="1h">1h</option>
                        <option value="1h 30m">1.5h</option>
                        <option value="2h">2h</option>
                      </select>
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder={`e.g. ${idx === 0 ? "Solve 2 DP problems on LeetCode" : idx === 1 ? "Cold email 5 tech recruiters on LinkedIn" : "System design study session"}`}
                    value={slot.title}
                    onChange={(e) => {
                      const updated = [...morningSlots];
                      updated[idx].title = e.target.value;
                      setMorningSlots(updated);
                    }}
                    className="form-input"
                    style={{ padding: "0.45rem 0.65rem", fontSize: "0.85rem" }}
                  />
                </div>
              ))}

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem", marginTop: "0.75rem" }}>
                <button type="button" onClick={() => setIsMorningModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <CheckSquare size={15} /> Save Today's Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
