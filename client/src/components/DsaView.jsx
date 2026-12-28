import React, { useState } from "react";
import {
  Code2,
  Plus,
  ExternalLink,
  RotateCcw,
  Search,
  Filter,
  Trash2,
  CheckCircle,
  Clock,
  BookOpen,
} from "lucide-react";

export default function DsaView({ problems, onAdd, onUpdate, onDelete }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    platform: "LeetCode",
    difficulty: "Medium",
    topic: "Arrays",
    status: "Solved",
    url: "",
    approachNotes: "",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
  });

  const topics = [
    "All",
    "Arrays",
    "Two Pointers",
    "Sliding Window",
    "Dynamic Programming",
    "Graphs",
    "Trees",
    "Binary Search",
    "Stack & Queue",
    "Greedy",
    "Backtracking",
  ];

  const filtered = problems.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.approachNotes?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTopic = selectedTopic === "All" || p.topic === selectedTopic;
    const matchesDifficulty = selectedDifficulty === "All" || p.difficulty === selectedDifficulty;
    return matchesSearch && matchesTopic && matchesDifficulty;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    onAdd(formData);
    setFormData({
      title: "",
      platform: "LeetCode",
      difficulty: "Medium",
      topic: "Arrays",
      status: "Solved",
      url: "",
      approachNotes: "",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    });
    setIsModalOpen(false);
  };

  const handleIncrementRevision = (p) => {
    onUpdate(p._id, {
      revisionCount: (p.revisionCount || 0) + 1,
      status: "Solved",
    });
  };

  const handleToggleNeedRevision = (p) => {
    const nextStatus = p.status === "Need Revision" ? "Solved" : "Need Revision";
    onUpdate(p._id, { status: nextStatus });
  };

  return (
    <div className="view-container" style={{ padding: "1.75rem 2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            DSA Practice & Problem Log
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Track algorithmic patterns, time & space complexity, and spaced repetition revisions.
          </p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn-primary">
          <Plus size={15} /> Add Problem
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-card" style={{ padding: "1rem 1.25rem", display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flex: 1, minWidth: "260px" }}>
          <Search size={16} color="var(--text-dim)" />
          <input
            type="text"
            placeholder="Search problems, patterns, or notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ padding: "0.5rem 0.75rem" }}
          />
        </div>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          {/* Difficulty Filter */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="form-input"
            style={{ width: "auto" }}
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          {/* Topic Filter */}
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="form-input"
            style={{ width: "auto" }}
          >
            {topics.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Problems List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
        {filtered.length === 0 ? (
          <div className="glass-card" style={{ padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
            No problems found matching your filters.
          </div>
        ) : (
          filtered.map((prob) => {
            const diffClass = prob.difficulty === "Easy" ? "badge-easy" : prob.difficulty === "Medium" ? "badge-medium" : "badge-hard";
            const needsRev = prob.status === "Need Revision";

            return (
              <div
                key={prob._id}
                className="glass-card"
                style={{
                  padding: "1.25rem 1.5rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "1.5rem",
                  flexWrap: "wrap",
                  borderLeft: needsRev ? "3px solid #f43f5e" : "1px solid var(--border-subtle)",
                }}
              >
                <div style={{ flex: 1, minWidth: "280px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "0.5rem" }}>
                    <span className={`badge ${diffClass}`}>{prob.difficulty}</span>
                    <span className="badge badge-indigo">{prob.topic}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                      {prob.platform}
                    </span>
                    {needsRev && (
                      <span className="badge" style={{ background: "rgba(244, 63, 94, 0.15)", color: "#fb7185", border: "1px solid rgba(244, 63, 94, 0.3)" }}>
                        Revision Due
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.4rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    {prob.title}
                    {prob.url && (
                      <a href={prob.url} target="_blank" rel="noreferrer" style={{ color: "var(--accent-cyan)", display: "inline-flex" }}>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </h3>

                  {prob.approachNotes && (
                    <p style={{ fontSize: "0.85rem", color: "#cbd5e1", lineHeight: 1.5, marginBottom: "0.6rem" }}>
                      {prob.approachNotes}
                    </p>
                  )}

                  <div style={{ display: "flex", gap: "1rem", fontSize: "0.75rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                    {prob.timeComplexity && <span>Time: {prob.timeComplexity}</span>}
                    {prob.spaceComplexity && <span>Space: {prob.spaceComplexity}</span>}
                  </div>
                </div>

                {/* Right Action Buttons */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", alignSelf: "center" }}>
                  <button
                    onClick={() => handleIncrementRevision(prob)}
                    className="btn-secondary"
                    style={{ padding: "0.45rem 0.8rem", fontSize: "0.78rem" }}
                    title="Mark revised (+1 revision count)"
                  >
                    <RotateCcw size={13} />
                    <span>Rev: {prob.revisionCount || 0}</span>
                  </button>

                  <button
                    onClick={() => handleToggleNeedRevision(prob)}
                    style={{
                      background: needsRev ? "rgba(244, 63, 94, 0.2)" : "rgba(255, 255, 255, 0.05)",
                      color: needsRev ? "#fb7185" : "var(--text-muted)",
                      border: "1px solid var(--border-subtle)",
                      padding: "0.45rem 0.8rem",
                      borderRadius: "8px",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.3rem",
                    }}
                  >
                    <CheckCircle size={13} />
                    <span>{needsRev ? "Needs Rev" : "Good"}</span>
                  </button>

                  <button
                    onClick={() => onDelete(prob._id)}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "var(--text-dim)",
                      cursor: "pointer",
                      padding: "0.4rem",
                    }}
                    title="Delete Problem"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Problem Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "520px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>
              Log New DSA Problem
            </h2>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Problem Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Subarray Sum Equals K"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Platform
                  </label>
                  <select
                    value={formData.platform}
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                    className="form-input"
                  >
                    <option value="LeetCode">LeetCode</option>
                    <option value="Codeforces">Codeforces</option>
                    <option value="GFG">GeeksforGeeks</option>
                    <option value="HackerRank">HackerRank</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Difficulty
                  </label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                    className="form-input"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Topic
                  </label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="form-input"
                  >
                    {topics.filter((t) => t !== "All").map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Problem URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://leetcode.com/..."
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    className="form-input"
                  >
                  </input>
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Key Approach & Intuition
                </label>
                <textarea
                  rows={3}
                  placeholder="Prefix sum + HashMap storing frequency of prefix sums seen..."
                  value={formData.approachNotes}
                  onChange={(e) => setFormData({ ...formData, approachNotes: e.target.value })}
                  className="form-input"
                  style={{ resize: "vertical" }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Time Complexity
                  </label>
                  <input
                    type="text"
                    placeholder="O(N)"
                    value={formData.timeComplexity}
                    onChange={(e) => setFormData({ ...formData, timeComplexity: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Space Complexity
                  </label>
                  <input
                    type="text"
                    placeholder="O(N)"
                    value={formData.spaceComplexity}
                    onChange={(e) => setFormData({ ...formData, spaceComplexity: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1rem" }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Problem
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
