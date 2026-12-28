import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Plus,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Trash2,
  Clock,
  ExternalLink,
} from "lucide-react";

export default function StudyView({ topics, onAddTopic, onUpdateTopic, onDeleteTopic }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Focus Timer state (25 minutes default)
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerMode, setTimerMode] = useState("focus"); // focus or rest

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    subject: "System Design",
    targetHours: 15,
    completedHours: 0,
    notes: "",
  });

  const subjects = ["System Design", "OS", "DBMS", "CN", "Fullstack", "AI & ML", "Algorithms"];

  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds((prev) => prev - 1), 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
      alert(timerMode === "focus" ? "🎉 Deep work sprint finished! Take a 5 min break." : "Break over! Ready for next session?");
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds, timerMode]);

  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);
  const resetTimer = (mode = "focus") => {
    setIsTimerRunning(false);
    setTimerMode(mode);
    setTimerSeconds(mode === "focus" ? 25 * 60 : 5 * 60);
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    onAddTopic({
      ...formData,
      targetHours: Number(formData.targetHours) || 10,
      completedHours: Number(formData.completedHours) || 0,
      status: "In Progress",
    });
    setFormData({ title: "", subject: "System Design", targetHours: 15, completedHours: 0, notes: "" });
    setIsModalOpen(false);
  };

  const handleAddHour = (topic) => {
    const newHours = Number(topic.completedHours || 0) + 1;
    const isCompleted = newHours >= Number(topic.targetHours);
    onUpdateTopic(topic._id, {
      completedHours: newHours,
      status: isCompleted ? "Completed" : "In Progress",
    });
  };

  return (
    <div style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            Study Planner & Coursework
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Structure core CS subjects, track study hours against targets, and maintain focused learning sessions.
          </p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn-primary">
          <Plus size={16} /> Add Syllabus Topic
        </button>
      </div>

      {/* Focus Timer Hero Card */}
      <div
        className="glass-card"
        style={{
          padding: "2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1.5rem",
          background: "linear-gradient(135deg, rgba(30, 27, 75, 0.6) 0%, rgba(15, 23, 42, 0.8) 100%)",
          border: "1px solid rgba(168, 85, 247, 0.25)",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <Clock size={18} color="#c084fc" />
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#c084fc", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Deep Work Pomodoro Engine
            </span>
          </div>
          <h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>
            {timerMode === "focus" ? "High-Intensity Focus Sprint" : "Cognitive Recovery Break"}
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            Zero-distraction protocol: 25 minutes of unbroken execution followed by 5 mins rest.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}>
          {/* Digital Timer */}
          <div style={{ fontSize: "3.5rem", fontWeight: 800, fontFamily: "var(--font-mono)", color: "#fff", letterSpacing: "-0.04em" }}>
            {formatTimer(timerSeconds)}
          </div>

          <div style={{ display: "flex", gap: "0.6rem" }}>
            <button
              onClick={toggleTimer}
              className="btn-primary"
              style={{
                padding: "0.75rem 1.4rem",
                fontSize: "0.95rem",
                background: isTimerRunning ? "#f43f5e" : "linear-gradient(135deg, #a855f7, #6366f1)",
              }}
            >
              {isTimerRunning ? <Pause size={18} /> : <Play size={18} />}
              <span>{isTimerRunning ? "Pause" : "Start Sprint"}</span>
            </button>
            <button
              onClick={() => resetTimer("focus")}
              className="btn-secondary"
              style={{ padding: "0.75rem" }}
              title="Reset 25m Focus"
            >
              <RotateCcw size={18} />
            </button>
            <button
              onClick={() => resetTimer("rest")}
              className="btn-secondary"
              style={{ padding: "0.75rem 1rem", fontSize: "0.85rem" }}
            >
              5m Rest
            </button>
          </div>
        </div>
      </div>

      {/* Syllabus Topics Grid */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
          <BookOpen size={18} color="var(--accent-indigo)" />
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Active Syllabus & Topics</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.25rem" }}>
          {topics.map((topic) => {
            const completed = Number(topic.completedHours || 0);
            const target = Number(topic.targetHours || 1);
            const percent = Math.min(100, Math.round((completed / target) * 100));
            const isDone = topic.status === "Completed" || percent >= 100;

            return (
              <div
                key={topic._id}
                className="glass-card"
                style={{
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "1rem",
                  borderLeft: isDone ? "3px solid #10b981" : "3px solid #a855f7",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                    <span className="badge badge-indigo">{topic.subject}</span>
                    <span className={`badge ${isDone ? "badge-easy" : "badge-medium"}`}>
                      {topic.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, margin: "0.5rem 0" }}>
                    {topic.title}
                  </h3>

                  {topic.notes && (
                    <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.5, marginBottom: "1rem" }}>
                      {topic.notes}
                    </p>
                  )}

                  <div style={{ marginBottom: "0.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "0.35rem" }}>
                      <span style={{ color: "var(--text-muted)" }}>Study Hours</span>
                      <span style={{ fontWeight: 700, color: "#fff" }}>
                        {completed} / {target} hrs ({percent}%)
                      </span>
                    </div>
                    <div className="progress-bar-bg">
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: `${percent}%`,
                          background: isDone ? "#10b981" : "linear-gradient(90deg, #a855f7, #6366f1)",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
                  <button
                    onClick={() => handleAddHour(topic)}
                    className="btn-secondary"
                    style={{ padding: "0.4rem 0.8rem", fontSize: "0.75rem" }}
                  >
                    +1 Hr Logged
                  </button>

                  <button
                    onClick={() => onDeleteTopic(topic._id)}
                    style={{ background: "transparent", border: "none", color: "var(--text-dim)", cursor: "pointer", padding: "0.4rem" }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Topic Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "480px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>
              Add Course or Syllabus Module
            </h2>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Topic Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Distributed Consensus (Raft & Paxos)"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="form-input"
                  >
                    {subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Target Hours
                  </label>
                  <input
                    type="number"
                    value={formData.targetHours}
                    onChange={(e) => setFormData({ ...formData, targetHours: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Syllabus Key Notes & Concepts
                </label>
                <textarea
                  rows={3}
                  placeholder="Leader election, log replication, split brain handling..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1rem" }}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Add Topic
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
