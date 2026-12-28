import React from "react";
import {
  Code2,
  Briefcase,
  Wallet,
  BookOpen,
  Dumbbell,
  CheckCircle2,
  ArrowRight,
  Plus,
  Bookmark,
  Calendar,
  Award,
} from "lucide-react";

export default function DashboardView({
  summary,
  habits,
  dailyTasks = [],
  onToggleHabit,
  onToggleTask,
  onNavigate,
  onQuickLog,
}) {
  if (!summary) {
    return (
      <div style={{ padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
        Loading dashboard...
      </div>
    );
  }

  const { dsaSummary, jobSummary, financeSummary, studySummary, fitnessSummary, habitSummary, resourceSummary } = summary;

  const todayStr = new Date().toISOString().split("T")[0];
  const todayTasks = dailyTasks.filter((t) => t.date === todayStr);
  const completedTasksCount = todayTasks.filter((t) => t.completed).length;
  const totalTasksCount = todayTasks.length;
  const tasksPct = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  return (
    <div className="view-container" style={{ padding: "1.75rem 2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Welcome Banner */}
      <div
        className="glass-card"
        style={{
          padding: "1.5rem 1.75rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.25rem",
        }}
      >
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.25rem" }}>
            Welcome back
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.86rem", maxWidth: "600px", lineHeight: 1.4 }}>
            Today's Plan: {completedTasksCount} of {totalTasksCount} targets completed ({tasksPct}%). {habitSummary.completedToday} of {habitSummary.totalHabits} daily habits checked off.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button onClick={() => onNavigate("tasks")} className="btn-primary">
            <Plus size={14} /> Morning Plan
          </button>
          <button onClick={() => onQuickLog("dsa")} className="btn-secondary">
            <Plus size={14} /> Log DSA
          </button>
          <button onClick={() => onQuickLog("resources")} className="btn-secondary">
            <Plus size={14} /> Bookmark Link
          </button>
          <button onClick={() => onQuickLog("fitness")} className="btn-secondary">
            <Plus size={14} /> Log Workout
          </button>
        </div>
      </div>

      {/* Today's Work Plan & Checklist Widget */}
      <div className="glass-card" style={{ padding: "1.25rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.85rem", flexWrap: "wrap", gap: "0.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: tasksPct === 100 && totalTasksCount > 0 ? "var(--success)" : "var(--primary)" }} />
            <h3 style={{ fontSize: "0.98rem", fontWeight: 600 }}>Today's Work Plan & Execution</h3>
            <span style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>
              ({completedTasksCount} / {totalTasksCount} completed)
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: "120px" }}>
              <div className="progress-bar-bg" style={{ height: "6px" }}>
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${tasksPct}%`,
                    background: tasksPct === 100 && totalTasksCount > 0 ? "var(--success)" : "var(--primary)",
                  }}
                />
              </div>
            </div>
            <button
              onClick={() => onNavigate("tasks")}
              style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", fontSize: "0.78rem", fontWeight: 500, display: "flex", alignItems: "center", gap: "0.2rem" }}
            >
              Open Full Planner <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* Task Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          {todayTasks.length > 0 ? (
            todayTasks.map((task) => (
              <div
                key={task._id}
                onClick={() => onToggleTask(task._id, !task.completed)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.6rem 0.85rem",
                  borderRadius: "6px",
                  background: task.completed ? "rgba(16, 185, 129, 0.05)" : "#131722",
                  border: `1px solid ${task.completed ? "rgba(16, 185, 129, 0.2)" : "var(--border-color)"}`,
                  cursor: "pointer",
                  transition: "background-color 0.12s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flex: 1 }}>
                  <div
                    style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "4px",
                      border: `1px solid ${task.completed ? "var(--success)" : "var(--text-muted)"}`,
                      background: task.completed ? "var(--success)" : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {task.completed && <span style={{ color: "#fff", fontSize: "10px", fontWeight: "bold" }}>✓</span>}
                  </div>
                  <span
                    style={{
                      fontSize: "0.84rem",
                      color: task.completed ? "var(--text-muted)" : "var(--text-primary)",
                      textDecoration: task.completed ? "line-through" : "none",
                    }}
                  >
                    {task.title}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                  <span style={{ fontSize: "0.7rem", padding: "0.15rem 0.45rem", borderRadius: "4px", background: "rgba(37, 99, 235, 0.1)", color: "#60a5fa" }}>
                    {task.category}
                  </span>
                  {task.timeEstimate && (
                    <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                      {task.timeEstimate}
                    </span>
                  )}
                  {task.priority === "high" && (
                    <span style={{ fontSize: "0.7rem", color: "#f87171", fontWeight: 600 }}>High</span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: "center", padding: "1.25rem", color: "var(--text-muted)", fontSize: "0.82rem" }}>
              No tasks scheduled for today yet.{" "}
              <button
                onClick={() => onNavigate("tasks")}
                style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", textDecoration: "underline", fontSize: "0.82rem" }}
              >
                Start morning planning
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Grid of Key Metric Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
        {/* 1. DSA Card */}
        <div className="glass-card" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Code2 size={16} color="var(--primary)" />
                <h3 style={{ fontSize: "0.92rem", fontWeight: 600 }}>DSA Practice</h3>
              </div>
              <button
                onClick={() => onNavigate("dsa")}
                style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.74rem" }}
              >
                View <ArrowRight size={12} />
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem", marginBottom: "0.6rem" }}>
              <span style={{ fontSize: "1.75rem", fontWeight: 700 }}>{dsaSummary.solved}</span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>solved</span>
            </div>

            <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
              <span className="badge badge-easy">{dsaSummary.easy} Easy</span>
              <span className="badge badge-medium">{dsaSummary.medium} Med</span>
              <span className="badge badge-hard">{dsaSummary.hard} Hard</span>
            </div>
          </div>

          <div style={{ padding: "0.5rem 0.65rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", border: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem" }}>
            <span style={{ color: "var(--text-muted)" }}>Revisions Due:</span>
            <span style={{ fontWeight: 600, color: dsaSummary.needRevision > 0 ? "var(--warning)" : "var(--success)" }}>
              {dsaSummary.needRevision} problems
            </span>
          </div>
        </div>

        {/* 2. Job Pipeline Card */}
        <div className="glass-card" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Briefcase size={16} color="var(--info)" />
                <h3 style={{ fontSize: "0.92rem", fontWeight: 600 }}>Job Applications</h3>
              </div>
              <button
                onClick={() => onNavigate("jobs")}
                style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.74rem" }}
              >
                View <ArrowRight size={12} />
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem", marginBottom: "0.6rem" }}>
              <span style={{ fontSize: "1.75rem", fontWeight: 700 }}>{jobSummary.active}</span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>active rounds</span>
            </div>

            <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
              <span className="badge badge-cyan">{jobSummary.assessments} OA</span>
              <span className="badge badge-indigo">{jobSummary.interviews} Tech</span>
              <span className="badge badge-easy">{jobSummary.offers} Offers</span>
            </div>
          </div>

          <div style={{ padding: "0.5rem 0.65rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", border: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem" }}>
            <span style={{ color: "var(--text-muted)" }}>Total Tracked:</span>
            <span style={{ fontWeight: 600 }}>{jobSummary.total} jobs</span>
          </div>
        </div>

        {/* 3. Finance & Wealth Card */}
        <div className="glass-card" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Wallet size={16} color="var(--success)" />
                <h3 style={{ fontSize: "0.92rem", fontWeight: 600 }}>Finance & Savings</h3>
              </div>
              <button
                onClick={() => onNavigate("finance")}
                style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.74rem" }}
              >
                View <ArrowRight size={12} />
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem", marginBottom: "0.6rem" }}>
              <span style={{ fontSize: "1.75rem", fontWeight: 700 }}>₹{financeSummary.netSavings.toLocaleString()}</span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>net balance</span>
            </div>

            <div style={{ marginBottom: "0.6rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.74rem", marginBottom: "0.25rem" }}>
                <span style={{ color: "var(--text-muted)" }}>Savings Rate</span>
                <span style={{ fontWeight: 600, color: "var(--success)" }}>{financeSummary.savingsRate}%</span>
              </div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${Math.min(100, Math.max(0, financeSummary.savingsRate))}%`, background: "var(--success)" }}
                />
              </div>
            </div>
          </div>

          <div style={{ padding: "0.5rem 0.65rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", border: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem" }}>
            <span style={{ color: "var(--text-muted)" }}>Active Goals:</span>
            <span style={{ fontWeight: 600 }}>{financeSummary.goalsCount} targets</span>
          </div>
        </div>

        {/* 4. Study & Focus Card */}
        <div className="glass-card" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <BookOpen size={16} color="var(--primary)" />
                <h3 style={{ fontSize: "0.92rem", fontWeight: 600 }}>Study Hours</h3>
              </div>
              <button
                onClick={() => onNavigate("study")}
                style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.74rem" }}
              >
                View <ArrowRight size={12} />
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem", marginBottom: "0.6rem" }}>
              <span style={{ fontSize: "1.75rem", fontWeight: 700 }}>{studySummary.totalHours} hrs</span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>logged</span>
            </div>

            <div style={{ marginBottom: "0.6rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.74rem", marginBottom: "0.25rem" }}>
                <span style={{ color: "var(--text-muted)" }}>Target: {studySummary.targetHours}h</span>
                <span style={{ fontWeight: 600, color: "var(--primary)" }}>{studySummary.progressRate}%</span>
              </div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${Math.min(100, studySummary.progressRate)}%` }}
                />
              </div>
            </div>
          </div>

          <div style={{ padding: "0.5rem 0.65rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", border: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem" }}>
            <span style={{ color: "var(--text-muted)" }}>Active Courses:</span>
            <span style={{ fontWeight: 600 }}>{studySummary.totalTopics} topics</span>
          </div>
        </div>

        {/* 5. Knowledge Vault Card */}
        <div className="glass-card" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Bookmark size={16} color="var(--info)" />
                <h3 style={{ fontSize: "0.92rem", fontWeight: 600 }}>Saved Resources</h3>
              </div>
              <button
                onClick={() => onNavigate("resources")}
                style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.74rem" }}
              >
                View <ArrowRight size={12} />
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem", marginBottom: "0.6rem" }}>
              <span style={{ fontSize: "1.75rem", fontWeight: 700 }}>{resourceSummary?.total || 5}</span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>bookmarks</span>
            </div>

            <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
              <span className="badge badge-medium">{resourceSummary?.unread || 1} To Read</span>
              <span className="badge badge-easy">{resourceSummary?.mastered || 2} Finished</span>
              <span className="badge badge-indigo">{resourceSummary?.favorites || 4} Favorites</span>
            </div>
          </div>

          <div style={{ padding: "0.5rem 0.65rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", border: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem" }}>
            <span style={{ color: "var(--text-muted)" }}>Library:</span>
            <span style={{ fontWeight: 600 }}>Up to date</span>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Daily Habits vs Daily Reflection */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "1.25rem" }}>
        {/* Left: Habits */}
        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
              <CheckCircle2 size={16} color="var(--primary)" />
              <h3 style={{ fontSize: "0.98rem", fontWeight: 600 }}>Daily Habits</h3>
            </div>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              {habitSummary.completedToday} / {habits?.length || 0} completed
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
            {habits && habits.length > 0 ? (
              habits.map((habit) => {
                const today = new Date().toISOString().split("T")[0];
                const isCompleted = habit.completedDates?.includes(today);
                return (
                  <div
                    key={habit._id}
                    onClick={() => onToggleHabit(habit._id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0.6rem 0.85rem",
                      borderRadius: "6px",
                      background: isCompleted ? "rgba(16, 185, 129, 0.06)" : "#131722",
                      border: `1px solid ${isCompleted ? "rgba(16, 185, 129, 0.2)" : "var(--border-color)"}`,
                      cursor: "pointer",
                      transition: "background-color 0.12s ease",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                      <div
                        style={{
                          width: "16px",
                          height: "16px",
                          borderRadius: "4px",
                          border: `1px solid ${isCompleted ? "var(--success)" : "var(--text-muted)"}`,
                          background: isCompleted ? "var(--success)" : "transparent",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {isCompleted && <span style={{ color: "#fff", fontSize: "10px", fontWeight: "bold" }}>✓</span>}
                      </div>
                      <span style={{ fontSize: "0.84rem", color: isCompleted ? "var(--text-muted)" : "var(--text-primary)", textDecoration: isCompleted ? "line-through" : "none" }}>
                        {habit.name}
                      </span>
                    </div>

                    <div style={{ fontSize: "0.72rem", color: "var(--warning)", fontWeight: 500 }}>
                      {habit.streak}d streak
                    </div>
                  </div>
                );
              })
            ) : (
              <div style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>No habits configured.</div>
            )}
          </div>
        </div>

        {/* Right: Reflection & Goals */}
        <div className="glass-card" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
            <Award size={16} color="var(--warning)" />
            <h3 style={{ fontSize: "0.98rem", fontWeight: 600 }}>Daily Notes & Goals</h3>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 0.9rem", borderRadius: "6px", background: "rgba(0,0,0,0.2)", border: "1px solid var(--border-color)" }}>
            <div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Current Focus</div>
              <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>{habitSummary.mood || "Focused"}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Completion Score</div>
              <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--success)" }}>{habitSummary.dailyScore} / 100</div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: "0.76rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.4rem" }}>
              Key Accomplishments:
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {habitSummary.wins?.map((win, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                  <span style={{ color: "var(--success)" }}>•</span> {win}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "0.76rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.4rem" }}>
              Tomorrow's Targets:
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {habitSummary.tomorrowGoals?.map((goal, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                  <span style={{ color: "var(--primary)" }}>→</span> {goal}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
