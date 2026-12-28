import React, { useState } from "react";
import { Code2, Wallet, Dumbbell, BookOpen, Briefcase, Bookmark, X } from "lucide-react";

export default function QuickLogModal({
  isOpen,
  initialType = "dsa",
  onClose,
  onAddDsa,
  onAddTx,
  onAddWorkout,
  onAddStudy,
  onAddJob,
  onAddResource,
}) {
  const [logType, setLogType] = useState(initialType);

  // Quick inputs
  const [dsaTitle, setDsaTitle] = useState("");
  const [dsaDiff, setDsaDiff] = useState("Medium");
  const [dsaTopic, setDsaTopic] = useState("Arrays");

  const [txTitle, setTxTitle] = useState("");
  const [txAmount, setTxAmount] = useState("");
  const [txType, setTxType] = useState("expense");

  const [workoutType, setWorkoutType] = useState("Push Day");
  const [workoutMins, setWorkoutMins] = useState(60);

  const [studyTitle, setStudyTitle] = useState("");
  const [studySubject, setStudySubject] = useState("System Design");
  const [studyHours, setStudyHours] = useState(2);

  const [jobCompany, setJobCompany] = useState("");
  const [jobRole, setJobRole] = useState("");

  const [resTitle, setResTitle] = useState("");
  const [resUrl, setResUrl] = useState("");
  const [resCat, setResCat] = useState("System Design");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (logType === "dsa" && dsaTitle.trim()) {
      onAddDsa({ title: dsaTitle, difficulty: dsaDiff, topic: dsaTopic, status: "Solved" });
    } else if (logType === "transaction" && txTitle.trim() && txAmount) {
      onAddTx({ title: txTitle, amount: Number(txAmount), type: txType, category: "Other" });
    } else if (logType === "fitness") {
      onAddWorkout({ workoutType, durationMinutes: Number(workoutMins), caloriesBurned: 450 });
    } else if (logType === "study" && studyTitle.trim()) {
      onAddStudy({ title: studyTitle, subject: studySubject, completedHours: Number(studyHours), targetHours: 10 });
    } else if (logType === "jobs" && jobCompany.trim() && jobRole.trim()) {
      onAddJob({ company: jobCompany, role: jobRole, stage: "Applied" });
    } else if (logType === "resources" && resTitle.trim() && resUrl.trim()) {
      onAddResource({ title: resTitle, url: resUrl, category: resCat, type: "Article / Blog", status: "To Read" });
    }
    onClose();
  };

  const navItems = [
    { id: "dsa", label: "DSA", icon: Code2 },
    { id: "resources", label: "Save Link", icon: Bookmark },
    { id: "transaction", label: "Expense", icon: Wallet },
    { id: "fitness", label: "Workout", icon: Dumbbell },
    { id: "study", label: "Study", icon: BookOpen },
    { id: "jobs", label: "Job", icon: Briefcase },
  ];

  return (
    <div className="modal-overlay">
      <div className="glass-card" style={{ width: "100%", maxWidth: "480px", padding: "1.75rem", background: "#0f172a", position: "relative" }}>
        <button
          onClick={onClose}
          style={{ position: "absolute", top: "1.25rem", right: "1.25rem", background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer" }}
        >
          <X size={18} />
        </button>

        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>
          Instant Telemetry Logger
        </h2>

        {/* Tab switchers */}
        <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1.25rem", overflowX: "auto", paddingBottom: "0.3rem" }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSel = logType === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLogType(item.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.45rem 0.7rem",
                  borderRadius: "8px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  border: isSel ? "1px solid #6366f1" : "1px solid var(--border-subtle)",
                  background: isSel ? "rgba(99, 102, 241, 0.2)" : "rgba(255, 255, 255, 0.03)",
                  color: isSel ? "#fff" : "var(--text-muted)",
                }}
              >
                <Icon size={14} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {logType === "resources" && (
            <>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Resource Title *</label>
                <input required type="text" placeholder="e.g. Scaling Postgres to 10M QPS" value={resTitle} onChange={(e) => setResTitle(e.target.value)} className="form-input" />
              </div>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>URL / Link *</label>
                <input required type="url" placeholder="https://..." value={resUrl} onChange={(e) => setResUrl(e.target.value)} className="form-input" />
              </div>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Category</label>
                <select value={resCat} onChange={(e) => setResCat(e.target.value)} className="form-input">
                  <option value="System Design">System Design</option>
                  <option value="DSA & Algorithms">DSA & Algorithms</option>
                  <option value="Frontend & React">Frontend & React</option>
                  <option value="Backend & DevOps">Backend & DevOps</option>
                  <option value="AI & Machine Learning">AI & Machine Learning</option>
                  <option value="Finance & Investing">Finance & Investing</option>
                  <option value="Career & Interview">Career & Interview</option>
                </select>
              </div>
            </>
          )}

          {logType === "dsa" && (
            <>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Problem Title</label>
                <input required type="text" placeholder="e.g. Lowest Common Ancestor" value={dsaTitle} onChange={(e) => setDsaTitle(e.target.value)} className="form-input" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Difficulty</label>
                  <select value={dsaDiff} onChange={(e) => setDsaDiff(e.target.value)} className="form-input">
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Topic</label>
                  <select value={dsaTopic} onChange={(e) => setDsaTopic(e.target.value)} className="form-input">
                    <option value="Arrays">Arrays</option>
                    <option value="Trees">Trees</option>
                    <option value="Graphs">Graphs</option>
                    <option value="Dynamic Programming">DP</option>
                    <option value="Binary Search">Binary Search</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {logType === "transaction" && (
            <>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Item Description</label>
                <input required type="text" placeholder="e.g. Coffee & Snack" value={txTitle} onChange={(e) => setTxTitle(e.target.value)} className="form-input" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Amount (₹)</label>
                  <input required type="number" placeholder="250" value={txAmount} onChange={(e) => setTxAmount(e.target.value)} className="form-input" />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Type</label>
                  <select value={txType} onChange={(e) => setTxType(e.target.value)} className="form-input">
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {logType === "fitness" && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Split</label>
                  <select value={workoutType} onChange={(e) => setWorkoutType(e.target.value)} className="form-input">
                    <option value="Push Day">Push Day</option>
                    <option value="Pull Day">Pull Day</option>
                    <option value="Legs Day">Legs Day</option>
                    <option value="Cardio & Core">Cardio & Core</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Duration (Mins)</label>
                  <input type="number" value={workoutMins} onChange={(e) => setWorkoutMins(e.target.value)} className="form-input" />
                </div>
              </div>
            </>
          )}

          {logType === "study" && (
            <>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Study Topic</label>
                <input required type="text" placeholder="e.g. Sharding & Partitioning" value={studyTitle} onChange={(e) => setStudyTitle(e.target.value)} className="form-input" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Subject</label>
                  <select value={studySubject} onChange={(e) => setStudySubject(e.target.value)} className="form-input">
                    <option value="System Design">System Design</option>
                    <option value="OS">OS</option>
                    <option value="DBMS">DBMS</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Hours Logged</label>
                  <input type="number" value={studyHours} onChange={(e) => setStudyHours(e.target.value)} className="form-input" />
                </div>
              </div>
            </>
          )}

          {logType === "jobs" && (
            <>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Company</label>
                <input required type="text" placeholder="e.g. Uber" value={jobCompany} onChange={(e) => setJobCompany(e.target.value)} className="form-input" />
              </div>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>Role</label>
                <input required type="text" placeholder="e.g. Software Engineer" value={jobRole} onChange={(e) => setJobRole(e.target.value)} className="form-input" />
              </div>
            </>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1rem" }}>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Log Telemetry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
