import React, { useState } from "react";
import {
  CheckCircle2,
  Plus,
  Flame,
  Award,
  Zap,
  Smile,
  Moon,
  Clock,
  Sparkles,
} from "lucide-react";

export default function HabitsView({ habits, dailyScore, onToggleHabit, onAddHabit, onUpdateScore }) {
  const [isHabitModalOpen, setIsHabitModalOpen] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");
  const [newHabitCat, setNewHabitCat] = useState("Productivity");

  // Daily reflection edit state
  const [scoreForm, setScoreForm] = useState({
    score: dailyScore?.score || 90,
    mood: dailyScore?.mood || "Laser Focused",
    productivityHours: dailyScore?.productivityHours || 7,
    sleepHours: dailyScore?.sleepHours || 7.5,
    newWin: "",
    newTomorrowGoal: "",
  });

  const today = new Date().toISOString().split("T")[0];

  const handleHabitSubmit = (e) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    onAddHabit({ name: newHabitName, category: newHabitCat });
    setNewHabitName("");
    setIsHabitModalOpen(false);
  };

  const handleScoreUpdate = (updates) => {
    const updated = { ...dailyScore, ...scoreForm, ...updates };
    onUpdateScore(updated);
  };

  const handleAddWin = (e) => {
    e.preventDefault();
    if (!scoreForm.newWin.trim()) return;
    const wins = [...(dailyScore?.wins || []), scoreForm.newWin.trim()];
    handleScoreUpdate({ wins });
    setScoreForm({ ...scoreForm, newWin: "" });
  };

  const handleAddTomorrowGoal = (e) => {
    e.preventDefault();
    if (!scoreForm.newTomorrowGoal.trim()) return;
    const tomorrowGoals = [...(dailyScore?.tomorrowGoals || []), scoreForm.newTomorrowGoal.trim()];
    handleScoreUpdate({ tomorrowGoals });
    setScoreForm({ ...scoreForm, newTomorrowGoal: "" });
  };

  const completedTodayCount = habits.filter((h) => h.completedDates?.includes(today)).length;
  const completionRate = habits.length > 0 ? Math.round((completedTodayCount / habits.length) * 100) : 0;

  return (
    <div style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            Daily Habits & Consistency
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Build consistent routines, track daily streaks, and record daily wins and reflection.
          </p>
        </div>

        <button onClick={() => setIsHabitModalOpen(true)} className="btn-primary">
          <Plus size={16} /> New Habit
        </button>
      </div>

      {/* Habit Consistency Dashboard */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.4rem" }}>Today's Execution</div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff" }}>
            {completedTodayCount} / {habits.length}
          </div>
          <div style={{ fontSize: "0.75rem", color: "#34d399", fontWeight: 600, marginTop: "0.35rem" }}>
            {completionRate}% Completion Rate
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.4rem" }}>Executive Score</div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#818cf8" }}>
            {dailyScore?.score || 90} <span style={{ fontSize: "0.9rem", color: "var(--text-dim)" }}>/ 100</span>
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
            Calculated from habits & deep work
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.4rem" }}>Focus Hours Logged</div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#38bdf8" }}>
            {dailyScore?.productivityHours || 7.5} <span style={{ fontSize: "0.9rem", color: "var(--text-dim)" }}>hrs</span>
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
            High-output state
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.4rem" }}>Rest & Recovery</div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#a855f7" }}>
            {dailyScore?.sleepHours || 7.5} <span style={{ fontSize: "0.9rem", color: "var(--text-dim)" }}>hrs</span>
          </div>
          <div style={{ fontSize: "0.75rem", color: "#34d399", fontWeight: 600, marginTop: "0.35rem" }}>
            Restorative sleep index
          </div>
        </div>
      </div>

      {/* Habits Matrix */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
          <CheckCircle2 size={18} color="var(--accent-indigo)" />
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Daily Atomic Habits</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1rem" }}>
          {habits.map((habit) => {
            const isCompleted = habit.completedDates?.includes(today);
            return (
              <div
                key={habit._id}
                onClick={() => onToggleHabit(habit._id)}
                className="glass-card"
                style={{
                  padding: "1.25rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  background: isCompleted ? "rgba(16, 185, 129, 0.08)" : "var(--bg-card)",
                  border: isCompleted ? "1px solid rgba(16, 185, 129, 0.3)" : "1px solid var(--border-subtle)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                  <div
                    style={{
                      width: "26px",
                      height: "26px",
                      borderRadius: "8px",
                      border: `2px solid ${isCompleted ? "#10b981" : "var(--text-dim)"}`,
                      background: isCompleted ? "#10b981" : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {isCompleted && <span style={{ color: "#fff", fontWeight: "bold" }}>✓</span>}
                  </div>

                  <div>
                    <div style={{ fontSize: "0.95rem", fontWeight: 600, color: isCompleted ? "#fff" : "#e2e8f0", textDecoration: isCompleted ? "line-through" : "none" }}>
                      {habit.name}
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-dim)", textTransform: "uppercase" }}>
                      {habit.category}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "#f59e0b", fontWeight: 700, fontSize: "0.85rem", background: "rgba(245, 158, 11, 0.1)", padding: "0.3rem 0.6rem", borderRadius: "8px" }}>
                  <Flame size={14} fill="#f59e0b" />
                  <span>{habit.streak}d streak</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Daily Reflection Journal: Wins & Targets */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "1.5rem" }}>
        {/* Wins */}
        <div className="glass-card" style={{ padding: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <Award size={18} color="#10b981" />
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>Today's Victorious Wins</h3>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
            {dailyScore?.wins?.map((win, idx) => (
              <div key={idx} style={{ padding: "0.6rem 0.85rem", borderRadius: "8px", background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border-subtle)", fontSize: "0.85rem", color: "#e2e8f0" }}>
                🏆 {win}
              </div>
            ))}
          </div>

          <form onSubmit={handleAddWin} style={{ display: "flex", gap: "0.5rem" }}>
            <input
              type="text"
              placeholder="Record a win..."
              value={scoreForm.newWin}
              onChange={(e) => setScoreForm({ ...scoreForm, newWin: e.target.value })}
              className="form-input"
              style={{ fontSize: "0.82rem" }}
            />
            <button type="submit" className="btn-secondary" style={{ padding: "0.5rem 0.8rem", whiteSpace: "nowrap" }}>
              Add
            </button>
          </form>
        </div>

        {/* Tomorrow's Priority Targets */}
        <div className="glass-card" style={{ padding: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <Sparkles size={18} color="var(--accent-indigo)" />
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>Tomorrow's Priority Targets</h3>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
            {dailyScore?.tomorrowGoals?.map((goal, idx) => (
              <div key={idx} style={{ padding: "0.6rem 0.85rem", borderRadius: "8px", background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border-subtle)", fontSize: "0.85rem", color: "#e2e8f0" }}>
                🎯 {goal}
              </div>
            ))}
          </div>

          <form onSubmit={handleAddTomorrowGoal} style={{ display: "flex", gap: "0.5rem" }}>
            <input
              type="text"
              placeholder="Next target..."
              value={scoreForm.newTomorrowGoal}
              onChange={(e) => setScoreForm({ ...scoreForm, newTomorrowGoal: e.target.value })}
              className="form-input"
              style={{ fontSize: "0.82rem" }}
            />
            <button type="submit" className="btn-secondary" style={{ padding: "0.5rem 0.8rem", whiteSpace: "nowrap" }}>
              Add
            </button>
          </form>
        </div>
      </div>

      {/* Add Habit Modal */}
      {isHabitModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "420px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>
              Create Daily Atomic Habit
            </h2>
            <form onSubmit={handleHabitSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Habit Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Read 20 pages or Meditate 10 mins"
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Category
                </label>
                <select
                  value={newHabitCat}
                  onChange={(e) => setNewHabitCat(e.target.value)}
                  className="form-input"
                >
                  <option value="Productivity">Productivity</option>
                  <option value="Learning">Learning</option>
                  <option value="Health">Health</option>
                  <option value="Mindset">Mindset</option>
                </select>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1rem" }}>
                <button type="button" onClick={() => setIsHabitModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Habit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
