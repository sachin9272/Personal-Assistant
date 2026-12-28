import React, { useState } from "react";
import {
  Building2,
  Plus,
  Search,
  Star,
  CheckCircle2,
  XCircle,
  Clock,
  HelpCircle,
  Lightbulb,
  Trash2,
  Calendar,
  ChevronDown,
  ChevronUp,
  Award,
  Code2,
  Copy,
  Check,
  BookOpen,
  Filter,
} from "lucide-react";

export default function InterviewExperiencesView({
  experiences = [],
  onAddExperience,
  onUpdateExperience,
  onDeleteExperience,
  onAddDsa,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(null);
  const [activeSubTab, setActiveSubTab] = useState("companies"); // "companies" or "questions"
  const [copiedQuestionIdx, setCopiedQuestionIdx] = useState(null);

  // Modals
  const [isFullExpModalOpen, setIsFullExpModalOpen] = useState(false);
  const [isQuickQuestionModalOpen, setIsQuickQuestionModalOpen] = useState(false);
  const [addingRoundToExp, setAddingRoundToExp] = useState(null);

  // Inline question input state: keyed by `${expId}-${roundIdx}`
  const [inlineQuestions, setInlineQuestions] = useState({});

  // Quick Question Modal State
  const [quickQForm, setQuickQForm] = useState({
    company: experiences[0]?.company || "Google",
    roundName: "Round 1: DSA & Coding",
    question: "",
    topic: "Arrays",
    addToDsa: false,
  });

  // New Round Modal State
  const [newRoundForm, setNewRoundForm] = useState({
    roundName: "",
    roundType: "Technical",
    duration: "60 mins",
    interviewer: "",
    verdict: "Cleared",
    questionsText: "",
    feedback: "",
  });

  // Full Experience Form State
  const [formData, setFormData] = useState({
    company: "",
    role: "Software Engineer",
    interviewDate: new Date().toISOString().split("T")[0],
    status: "In Progress",
    difficulty: 3,
    offerDetails: "",
    overallExperience: "",
    keyTakeaways: "",
    preparationTips: "",
    rounds: [
      {
        roundName: "Round 1: DSA & Coding",
        roundType: "Technical",
        duration: "60 mins",
        interviewer: "",
        questionsText: "",
        feedback: "",
        verdict: "Cleared",
      },
    ],
  });

  const statuses = ["All", "Offer Received", "In Progress", "Rejected", "Ghosted"];

  // Filter experiences
  const filtered = experiences.filter((exp) => {
    const matchesSearch =
      exp.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.overallExperience?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.rounds?.some((r) =>
        r.questions?.some((q) => q.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    const matchesStatus = statusFilter === "All" || exp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Flatten all questions for Question Bank tab
  const allQuestions = [];
  experiences.forEach((exp) => {
    (exp.rounds || []).forEach((round, rIdx) => {
      (round.questions || []).forEach((q, qIdx) => {
        allQuestions.push({
          id: `${exp._id}-${rIdx}-${qIdx}`,
          expId: exp._id,
          company: exp.company,
          role: exp.role,
          date: exp.interviewDate,
          roundName: round.roundName,
          roundType: round.roundType,
          question: q,
          verdict: round.verdict,
        });
      });
    });
  });

  const filteredQuestions = allQuestions.filter((item) => {
    return (
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.roundName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Add Question to specific round
  const handleAddQuestionToRound = (exp, roundIdx) => {
    const key = `${exp._id}-${roundIdx}`;
    const questionText = inlineQuestions[key];
    if (!questionText || !questionText.trim()) return;

    const updatedRounds = exp.rounds.map((r, idx) => {
      if (idx === roundIdx) {
        return {
          ...r,
          questions: [...(r.questions || []), questionText.trim()],
        };
      }
      return r;
    });

    onUpdateExperience(exp._id, { rounds: updatedRounds });
    setInlineQuestions({ ...inlineQuestions, [key]: "" });
  };

  // Delete Question from specific round
  const handleDeleteQuestionFromRound = (exp, roundIdx, qIdx) => {
    const updatedRounds = exp.rounds.map((r, idx) => {
      if (idx === roundIdx) {
        return {
          ...r,
          questions: (r.questions || []).filter((_, i) => i !== qIdx),
        };
      }
      return r;
    });
    onUpdateExperience(exp._id, { rounds: updatedRounds });
  };

  // Quick Question Modal Submit
  const handleQuickQuestionSubmit = (e) => {
    e.preventDefault();
    if (!quickQForm.question.trim()) return;

    // Find company or create new
    const existingExp = experiences.find(
      (exp) => exp.company.toLowerCase() === quickQForm.company.trim().toLowerCase()
    );

    if (existingExp) {
      // Find round or append to first round
      let roundMatched = false;
      const updatedRounds = existingExp.rounds.map((r) => {
        if (r.roundName.toLowerCase() === quickQForm.roundName.trim().toLowerCase() || !roundMatched) {
          roundMatched = true;
          return {
            ...r,
            questions: [...(r.questions || []), quickQForm.question.trim()],
          };
        }
        return r;
      });

      if (!roundMatched) {
        updatedRounds.push({
          roundName: quickQForm.roundName.trim() || "Round 1: Technical",
          roundType: "Technical",
          duration: "60 mins",
          questions: [quickQForm.question.trim()],
          verdict: "Cleared",
        });
      }

      onUpdateExperience(existingExp._id, { rounds: updatedRounds });
    } else {
      // Create new interview experience for this company
      onAddExperience({
        company: quickQForm.company.trim(),
        role: "Software Engineer",
        interviewDate: new Date().toISOString().split("T")[0],
        status: "In Progress",
        difficulty: 3,
        rounds: [
          {
            roundName: quickQForm.roundName.trim() || "Round 1: DSA & Coding",
            roundType: "Technical",
            duration: "60 mins",
            questions: [quickQForm.question.trim()],
            verdict: "Cleared",
          },
        ],
      });
    }

    // Optional: Also save to DSA tracker
    if (quickQForm.addToDsa && onAddDsa) {
      onAddDsa({
        title: quickQForm.question.trim(),
        difficulty: "Medium",
        topic: quickQForm.topic || "Arrays",
        status: "Need Revision",
        approachNotes: `Asked in ${quickQForm.company} interview (${quickQForm.roundName}).`,
      });
    }

    setIsQuickQuestionModalOpen(false);
    setQuickQForm({
      company: experiences[0]?.company || "Google",
      roundName: "Round 1: DSA & Coding",
      question: "",
      topic: "Arrays",
      addToDsa: false,
    });
  };

  // Add New Round Submit
  const handleAddNewRoundSubmit = (e) => {
    e.preventDefault();
    if (!addingRoundToExp || !newRoundForm.roundName.trim()) return;

    const formattedQuestions = newRoundForm.questionsText
      ? newRoundForm.questionsText.split("\n").filter((q) => q.trim())
      : [];

    const newRound = {
      roundName: newRoundForm.roundName.trim(),
      roundType: newRoundForm.roundType,
      duration: newRoundForm.duration,
      interviewer: newRoundForm.interviewer,
      verdict: newRoundForm.verdict,
      questions: formattedQuestions,
      feedback: newRoundForm.feedback,
    };

    const updatedRounds = [...(addingRoundToExp.rounds || []), newRound];
    onUpdateExperience(addingRoundToExp._id, { rounds: updatedRounds });

    setAddingRoundToExp(null);
    setNewRoundForm({
      roundName: "",
      roundType: "Technical",
      duration: "60 mins",
      interviewer: "",
      verdict: "Cleared",
      questionsText: "",
      feedback: "",
    });
  };

  // Copy question to clipboard
  const handleCopyQuestion = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedQuestionIdx(idx);
    setTimeout(() => setCopiedQuestionIdx(null), 2000);
  };

  // One-click send question to DSA Practice
  const handleSendToDsa = (qText, company) => {
    if (onAddDsa) {
      onAddDsa({
        title: qText,
        difficulty: "Medium",
        topic: "Arrays",
        status: "Need Revision",
        approachNotes: `Real question from ${company} interview.`,
      });
      alert(`"${qText}" added to your DSA Practice tracker!`);
    }
  };

  // Full experience submit
  const handleAddRoundField = () => {
    setFormData({
      ...formData,
      rounds: [
        ...formData.rounds,
        {
          roundName: `Round ${formData.rounds.length + 1}: Technical / System Design`,
          roundType: "Technical",
          duration: "60 mins",
          interviewer: "",
          questionsText: "",
          feedback: "",
          verdict: "Cleared",
        },
      ],
    });
  };

  const handleRemoveRoundField = (idx) => {
    setFormData({
      ...formData,
      rounds: formData.rounds.filter((_, i) => i !== idx),
    });
  };

  const handleRoundChange = (idx, field, val) => {
    const updated = [...formData.rounds];
    updated[idx][field] = val;
    setFormData({ ...formData, rounds: updated });
  };

  const handleFullExpSubmit = (e) => {
    e.preventDefault();
    if (!formData.company.trim() || !formData.role.trim()) return;

    const formattedRounds = formData.rounds.map((r) => ({
      roundName: r.roundName,
      roundType: r.roundType,
      duration: r.duration,
      interviewer: r.interviewer,
      feedback: r.feedback,
      verdict: r.verdict,
      questions: r.questionsText
        ? r.questionsText.split("\n").filter((q) => q.trim())
        : [],
    }));

    onAddExperience({
      company: formData.company.trim(),
      role: formData.role.trim(),
      interviewDate: formData.interviewDate,
      status: formData.status,
      difficulty: Number(formData.difficulty),
      offerDetails: formData.offerDetails,
      overallExperience: formData.overallExperience,
      keyTakeaways: formData.keyTakeaways,
      preparationTips: formData.preparationTips,
      rounds: formattedRounds,
    });

    setIsFullExpModalOpen(false);
  };

  const getStatusBadge = (status) => {
    if (status === "Offer Received") {
      return (
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: 600,
            padding: "0.2rem 0.55rem",
            borderRadius: "4px",
            background: "rgba(16, 185, 129, 0.12)",
            color: "#34d399",
            border: "1px solid rgba(16, 185, 129, 0.25)",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.3rem",
          }}
        >
          <Award size={12} /> Offer Received
        </span>
      );
    }
    if (status === "In Progress") {
      return (
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: 600,
            padding: "0.2rem 0.55rem",
            borderRadius: "4px",
            background: "rgba(59, 130, 246, 0.12)",
            color: "#60a5fa",
            border: "1px solid rgba(59, 130, 246, 0.25)",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.3rem",
          }}
        >
          <Clock size={12} /> In Progress
        </span>
      );
    }
    if (status === "Rejected") {
      return (
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: 600,
            padding: "0.2rem 0.55rem",
            borderRadius: "4px",
            background: "rgba(239, 68, 68, 0.12)",
            color: "#f87171",
            border: "1px solid rgba(239, 68, 68, 0.25)",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.3rem",
          }}
        >
          <XCircle size={12} /> Rejected
        </span>
      );
    }
    return (
      <span
        style={{
          fontSize: "0.72rem",
          fontWeight: 600,
          padding: "0.2rem 0.55rem",
          borderRadius: "4px",
          background: "rgba(100, 116, 139, 0.15)",
          color: "#94a3b8",
          border: "1px solid rgba(100, 116, 139, 0.25)",
        }}
      >
        {status}
      </span>
    );
  };

  return (
    <div className="view-container" style={{ padding: "1.75rem 2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
            <Building2 size={18} color="var(--primary)" />
            <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Company Interview Experiences & Question Bank</h1>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Add questions asked in real interviews, track rounds, and build your company question archive.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
          <button onClick={() => setIsQuickQuestionModalOpen(true)} className="btn-secondary">
            <Plus size={15} color="var(--primary)" /> + Add Interview Question
          </button>
          <button onClick={() => setIsFullExpModalOpen(true)} className="btn-primary">
            <Plus size={15} /> Log Full Company Debrief
          </button>
        </div>
      </div>

      {/* Sub Tabs: Company Debriefs vs All Questions Bank */}
      <div style={{ display: "flex", gap: "0.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.75rem" }}>
        <button
          onClick={() => setActiveSubTab("companies")}
          className="btn-secondary"
          style={{
            padding: "0.4rem 0.9rem",
            fontSize: "0.82rem",
            background: activeSubTab === "companies" ? "var(--primary)" : "transparent",
            color: activeSubTab === "companies" ? "#fff" : "var(--text-secondary)",
            borderColor: activeSubTab === "companies" ? "var(--primary)" : "var(--border-color)",
          }}
        >
          Company Debriefs ({experiences.length})
        </button>
        <button
          onClick={() => setActiveSubTab("questions")}
          className="btn-secondary"
          style={{
            padding: "0.4rem 0.9rem",
            fontSize: "0.82rem",
            background: activeSubTab === "questions" ? "var(--primary)" : "transparent",
            color: activeSubTab === "questions" ? "#fff" : "var(--text-secondary)",
            borderColor: activeSubTab === "questions" ? "var(--primary)" : "var(--border-color)",
          }}
        >
          All Questions Bank ({allQuestions.length})
        </button>
      </div>

      {/* Search Bar */}
      <div
        className="glass-card"
        style={{
          padding: "1rem 1.25rem",
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flex: 1, minWidth: "260px" }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder={
              activeSubTab === "questions"
                ? "Search questions (e.g. cache, Trie, deadlock, concurrency, rate limiter)..."
                : "Search by company (Google, Razorpay, Uber), role, or questions..."
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ padding: "0.5rem 0.75rem" }}
          />
        </div>

        {activeSubTab === "companies" && (
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="form-select"
              style={{ width: "160px" }}
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* VIEW 1: COMPANY DEBRIEFS & INLINE QUESTIONS */}
      {/* ======================================================== */}
      {activeSubTab === "companies" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {filtered.length > 0 ? (
            filtered.map((exp) => {
              const isExpanded = expandedId === exp._id;
              return (
                <div
                  key={exp._id}
                  className="glass-card"
                  style={{
                    padding: "1.35rem 1.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  {/* Header row */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.75rem" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                        <span style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)" }}>
                          {exp.company}
                        </span>
                        <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>•</span>
                        <span style={{ fontSize: "0.95rem", fontWeight: 500, color: "var(--text-secondary)" }}>
                          {exp.role}
                        </span>
                        {getStatusBadge(exp.status)}
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "0.35rem", fontSize: "0.76rem", color: "var(--text-muted)" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                          <Calendar size={13} /> {exp.interviewDate}
                        </span>
                        <span>Difficulty: {"★".repeat(exp.difficulty || 3)}{"☆".repeat(5 - (exp.difficulty || 3))}</span>
                        {exp.offerDetails && (
                          <span style={{ color: "var(--success)", fontWeight: 600 }}>
                            Offer: {exp.offerDetails}
                          </span>
                        )}
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : exp._id)}
                        className="btn-secondary"
                        style={{ padding: "0.35rem 0.65rem", fontSize: "0.78rem" }}
                      >
                        {isExpanded ? (
                          <>
                            Hide Rounds <ChevronUp size={14} />
                          </>
                        ) : (
                          <>
                            View {exp.rounds?.length || 0} Rounds <ChevronDown size={14} />
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => onDeleteExperience(exp._id)}
                        style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "0.3rem" }}
                        title="Delete experience"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Overall summary snippet */}
                  {exp.overallExperience && (
                    <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                      {exp.overallExperience}
                    </p>
                  )}

                  {/* Expanded Details: Rounds, Questions & Inline Question Input */}
                  {isExpanded && (
                    <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                      {/* Key Takeaways & Prep Tips */}
                      {(exp.keyTakeaways || exp.preparationTips) && (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "0.75rem" }}>
                          {exp.keyTakeaways && (
                            <div style={{ padding: "0.85rem", borderRadius: "6px", background: "#131722", border: "1px solid var(--border-color)" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.78rem", fontWeight: 600, color: "#fbbf24", marginBottom: "0.3rem" }}>
                                <Lightbulb size={14} /> Key Takeaways & Lessons
                              </div>
                              <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.45 }}>
                                {exp.keyTakeaways}
                              </div>
                            </div>
                          )}

                          {exp.preparationTips && (
                            <div style={{ padding: "0.85rem", borderRadius: "6px", background: "#131722", border: "1px solid var(--border-color)" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.78rem", fontWeight: 600, color: "#60a5fa", marginBottom: "0.3rem" }}>
                                <HelpCircle size={14} /> Recommended Prep Tips
                              </div>
                              <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.45 }}>
                                {exp.preparationTips}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Rounds List with Inline Questions & Add Question input */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--text-primary)" }}>
                            Interview Rounds & Questions Asked:
                          </div>
                          <button
                            onClick={() => setAddingRoundToExp(exp)}
                            className="btn-secondary"
                            style={{ padding: "0.25rem 0.55rem", fontSize: "0.74rem" }}
                          >
                            + Add New Round
                          </button>
                        </div>

                        {exp.rounds && exp.rounds.length > 0 ? (
                          exp.rounds.map((round, rIdx) => {
                            const inlineKey = `${exp._id}-${rIdx}`;
                            return (
                              <div
                                key={rIdx}
                                style={{
                                  padding: "0.95rem 1.15rem",
                                  borderRadius: "6px",
                                  background: "#10141e",
                                  border: "1px solid var(--border-color)",
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "0.75rem",
                                }}
                              >
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                    <span style={{ fontWeight: 600, fontSize: "0.88rem", color: "var(--text-primary)" }}>
                                      {round.roundName}
                                    </span>
                                    <span style={{ fontSize: "0.72rem", padding: "0.15rem 0.45rem", borderRadius: "4px", background: "rgba(37, 99, 235, 0.12)", color: "#60a5fa" }}>
                                      {round.roundType}
                                    </span>
                                    {round.duration && (
                                      <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                                        • {round.duration}
                                      </span>
                                    )}
                                  </div>

                                  {round.verdict && (
                                    <span
                                      style={{
                                        fontSize: "0.72rem",
                                        fontWeight: 600,
                                        padding: "0.15rem 0.45rem",
                                        borderRadius: "4px",
                                        background:
                                          round.verdict.includes("Hire") || round.verdict === "Cleared"
                                            ? "rgba(16, 185, 129, 0.12)"
                                            : "rgba(239, 68, 68, 0.12)",
                                        color:
                                          round.verdict.includes("Hire") || round.verdict === "Cleared"
                                            ? "#34d399"
                                            : "#f87171",
                                      }}
                                    >
                                      {round.verdict}
                                    </span>
                                  )}
                                </div>

                                {/* Questions List */}
                                <div>
                                  <div style={{ fontSize: "0.74rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: "0.4rem" }}>
                                    Questions Asked ({round.questions?.length || 0}):
                                  </div>

                                  {round.questions && round.questions.length > 0 ? (
                                    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                                      {round.questions.map((q, qIdx) => (
                                        <div
                                          key={qIdx}
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            padding: "0.5rem 0.75rem",
                                            borderRadius: "4px",
                                            background: "#161b26",
                                            border: "1px solid var(--border-color)",
                                            fontSize: "0.82rem",
                                            gap: "0.75rem",
                                          }}
                                        >
                                          <div style={{ flex: 1, color: "var(--text-secondary)", lineHeight: 1.4 }}>
                                            <span style={{ color: "var(--primary)", fontWeight: 600, marginRight: "0.4rem" }}>
                                              Q{qIdx + 1}.
                                            </span>
                                            {q}
                                          </div>

                                          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                                            <button
                                              onClick={() => handleCopyQuestion(q, `${rIdx}-${qIdx}`)}
                                              style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "0.2rem" }}
                                              title="Copy Question"
                                            >
                                              {copiedQuestionIdx === `${rIdx}-${qIdx}` ? <Check size={13} color="var(--success)" /> : <Copy size={13} />}
                                            </button>

                                            {onAddDsa && (
                                              <button
                                                onClick={() => handleSendToDsa(q, exp.company)}
                                                className="btn-secondary"
                                                style={{ padding: "0.2rem 0.45rem", fontSize: "0.7rem", gap: "0.2rem" }}
                                                title="Save as practice problem in DSA tracker"
                                              >
                                                <Code2 size={12} /> Add to DSA
                                              </button>
                                            )}

                                            <button
                                              onClick={() => handleDeleteQuestionFromRound(exp, rIdx, qIdx)}
                                              style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "0.2rem" }}
                                              title="Remove Question"
                                            >
                                              <Trash2 size={13} />
                                            </button>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  ) : (
                                    <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontStyle: "italic", marginBottom: "0.4rem" }}>
                                      No questions recorded for this round yet. Add one below!
                                    </div>
                                  )}
                                </div>

                                {/* INLINE ADD QUESTION INPUT FOR THIS ROUND */}
                                <form
                                  onSubmit={(e) => {
                                    e.preventDefault();
                                    handleAddQuestionToRound(exp, rIdx);
                                  }}
                                  style={{
                                    display: "flex",
                                    gap: "0.5rem",
                                    alignItems: "center",
                                    marginTop: "0.25rem",
                                  }}
                                >
                                  <input
                                    type="text"
                                    placeholder={`+ Add a question asked in ${round.roundName} (press Enter to save)...`}
                                    value={inlineQuestions[inlineKey] || ""}
                                    onChange={(e) =>
                                      setInlineQuestions({ ...inlineQuestions, [inlineKey]: e.target.value })
                                    }
                                    className="form-input"
                                    style={{ flex: 1, padding: "0.4rem 0.65rem", fontSize: "0.82rem" }}
                                  />
                                  <button
                                    type="submit"
                                    className="btn-secondary"
                                    style={{ padding: "0.4rem 0.85rem", fontSize: "0.78rem", whiteSpace: "nowrap" }}
                                  >
                                    <Plus size={13} /> Add Question
                                  </button>
                                </form>

                                {/* Feedback */}
                                {round.feedback && (
                                  <div style={{ fontSize: "0.76rem", color: "var(--text-muted)", fontStyle: "italic", marginTop: "0.1rem" }}>
                                    <strong style={{ fontStyle: "normal", color: "var(--text-secondary)" }}>Feedback: </strong>
                                    {round.feedback}
                                  </div>
                                )}
                              </div>
                            );
                          })
                        ) : (
                          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                            No rounds recorded.
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div
              className="glass-card"
              style={{
                padding: "2.5rem 1.5rem",
                textAlign: "center",
                color: "var(--text-muted)",
              }}
            >
              <Building2 size={32} style={{ margin: "0 auto 0.75rem", opacity: 0.4 }} />
              <div style={{ fontSize: "0.92rem", fontWeight: 500, marginBottom: "0.25rem" }}>
                No interview experiences found
              </div>
              <div style={{ fontSize: "0.8rem", maxWidth: "340px", margin: "0 auto" }}>
                Click "+ Add Interview Question" or "+ Log Full Company Debrief" to record questions and interview rounds.
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* VIEW 2: QUESTION BANK TAB */}
      {/* ======================================================== */}
      {activeSubTab === "questions" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }}>
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              Showing {filteredQuestions.length} questions asked across all companies
            </span>
            <button onClick={() => setIsQuickQuestionModalOpen(true)} className="btn-primary" style={{ padding: "0.35rem 0.75rem", fontSize: "0.78rem" }}>
              <Plus size={13} /> + Add Question
            </button>
          </div>

          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((item, idx) => (
              <div
                key={item.id}
                className="glass-card"
                style={{
                  padding: "0.85rem 1.15rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem", flexWrap: "wrap" }}>
                    <span style={{ fontWeight: 700, fontSize: "0.84rem", color: "#60a5fa" }}>
                      {item.company}
                    </span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.74rem" }}>•</span>
                    <span style={{ fontSize: "0.74rem", color: "var(--text-secondary)" }}>
                      {item.roundName}
                    </span>
                    <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.4rem", borderRadius: "3px", background: "rgba(37, 99, 235, 0.1)", color: "#93c5fd" }}>
                      {item.roundType}
                    </span>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                      {item.date}
                    </span>
                  </div>

                  <div style={{ fontSize: "0.86rem", color: "var(--text-primary)", fontWeight: 500, lineHeight: 1.45 }}>
                    {item.question}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <button
                    onClick={() => handleCopyQuestion(item.question, idx)}
                    className="btn-secondary"
                    style={{ padding: "0.3rem 0.6rem", fontSize: "0.74rem" }}
                    title="Copy Question"
                  >
                    {copiedQuestionIdx === idx ? <Check size={13} color="var(--success)" /> : <Copy size={13} />}
                  </button>

                  {onAddDsa && (
                    <button
                      onClick={() => handleSendToDsa(item.question, item.company)}
                      className="btn-primary"
                      style={{ padding: "0.3rem 0.6rem", fontSize: "0.74rem", gap: "0.25rem" }}
                      title="Add to DSA Practice log"
                    >
                      <Code2 size={13} /> Practice
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="glass-card" style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.85rem" }}>
              No interview questions match your search.
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* QUICK ADD QUESTION MODAL */}
      {/* ======================================================== */}
      {isQuickQuestionModalOpen && (
        <div className="modal-overlay" onClick={() => setIsQuickQuestionModalOpen(false)}>
          <div
            className="glass-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "520px",
              padding: "1.75rem",
            }}
          >
            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.25rem" }}>
              + Add Interview Question
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.84rem", marginBottom: "1.25rem" }}>
              Record a question asked during an interview to save it to your company archive.
            </p>

            <form onSubmit={handleQuickQuestionSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Google, Razorpay, CRED, Uber"
                  value={quickQForm.company}
                  onChange={(e) => setQuickQForm({ ...quickQForm, company: e.target.value })}
                  className="form-input"
                  list="company-suggestions"
                />
                <datalist id="company-suggestions">
                  {experiences.map((e) => (
                    <option key={e._id} value={e.company} />
                  ))}
                </datalist>
              </div>

              <div>
                <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                  Round Name / Type
                </label>
                <input
                  type="text"
                  placeholder="e.g. Round 1: DSA / Coding, Machine Coding, System Design"
                  value={quickQForm.roundName}
                  onChange={(e) => setQuickQForm({ ...quickQForm, roundName: e.target.value })}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                  Question Asked *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. Design LRU Cache with O(1) time complexity and discuss concurrent read/write locks..."
                  value={quickQForm.question}
                  onChange={(e) => setQuickQForm({ ...quickQForm, question: e.target.value })}
                  className="form-input"
                />
              </div>

              {/* Checkbox: Also practice in DSA */}
              <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                <input
                  type="checkbox"
                  checked={quickQForm.addToDsa}
                  onChange={(e) => setQuickQForm({ ...quickQForm, addToDsa: e.target.checked })}
                  style={{ accentColor: "var(--primary)" }}
                />
                Also add this to my DSA Practice problem tracker
              </label>

              {quickQForm.addToDsa && (
                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Algorithm Topic
                  </label>
                  <select
                    value={quickQForm.topic}
                    onChange={(e) => setQuickQForm({ ...quickQForm, topic: e.target.value })}
                    className="form-select"
                  >
                    <option value="Arrays">Arrays</option>
                    <option value="Two Pointers">Two Pointers</option>
                    <option value="Dynamic Programming">Dynamic Programming</option>
                    <option value="Graphs">Graphs</option>
                    <option value="Trees">Trees</option>
                    <option value="Binary Search">Binary Search</option>
                    <option value="System Design">System Design</option>
                  </select>
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem", marginTop: "0.5rem" }}>
                <button type="button" onClick={() => setIsQuickQuestionModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <CheckCircle2 size={15} /> Save Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* ADD NEW ROUND TO COMPANY MODAL */}
      {/* ======================================================== */}
      {addingRoundToExp && (
        <div className="modal-overlay" onClick={() => setAddingRoundToExp(null)}>
          <div
            className="glass-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "520px",
              padding: "1.75rem",
            }}
          >
            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.25rem" }}>
              Add Round to {addingRoundToExp.company}
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.84rem", marginBottom: "1.25rem" }}>
              Record details and questions asked in an additional round.
            </p>

            <form onSubmit={handleAddNewRoundSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              <div>
                <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                  Round Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder={`e.g. Round ${((addingRoundToExp.rounds || []).length + 1)}: System Design / Hiring Manager`}
                  value={newRoundForm.roundName}
                  onChange={(e) => setNewRoundForm({ ...newRoundForm, roundName: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Round Type
                  </label>
                  <select
                    value={newRoundForm.roundType}
                    onChange={(e) => setNewRoundForm({ ...newRoundForm, roundType: e.target.value })}
                    className="form-select"
                  >
                    <option value="Technical">Technical</option>
                    <option value="System Design">System Design</option>
                    <option value="Behavioral">Behavioral</option>
                    <option value="Online Assessment">Assessment</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Verdict
                  </label>
                  <select
                    value={newRoundForm.verdict}
                    onChange={(e) => setNewRoundForm({ ...newRoundForm, verdict: e.target.value })}
                    className="form-select"
                  >
                    <option value="Strong Hire">Strong Hire</option>
                    <option value="Hire">Hire</option>
                    <option value="Lean Hire">Lean Hire</option>
                    <option value="Cleared">Cleared</option>
                    <option value="No Hire">No Hire</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                  Questions Asked (one per line)
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter questions asked in this round..."
                  value={newRoundForm.questionsText}
                  onChange={(e) => setNewRoundForm({ ...newRoundForm, questionsText: e.target.value })}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                  Feedback / Notes
                </label>
                <input
                  type="text"
                  placeholder="Interviewer notes or key topics discussed..."
                  value={newRoundForm.feedback}
                  onChange={(e) => setNewRoundForm({ ...newRoundForm, feedback: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem", marginTop: "0.5rem" }}>
                <button type="button" onClick={() => setAddingRoundToExp(null)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <CheckCircle2 size={15} /> Add Round
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* FULL COMPANY DEBRIEF MODAL */}
      {/* ======================================================== */}
      {isFullExpModalOpen && (
        <div className="modal-overlay" onClick={() => setIsFullExpModalOpen(false)}>
          <div
            className="glass-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "680px",
              padding: "1.75rem",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.25rem" }}>
              Log Full Company Interview Experience
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.84rem", marginBottom: "1.25rem" }}>
              Capture questions, algorithmic edge cases, system trade-offs, and hiring manager debriefs.
            </p>

            <form onSubmit={handleFullExpSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Google, Razorpay, Uber"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Role Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SDE-2 Backend, Full Stack"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Interview Date
                  </label>
                  <input
                    type="date"
                    value={formData.interviewDate}
                    onChange={(e) => setFormData({ ...formData, interviewDate: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Outcome Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="form-select"
                  >
                    <option value="In Progress">In Progress</option>
                    <option value="Offer Received">Offer Received</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Withdrawn">Withdrawn</option>
                    <option value="Ghosted">Ghosted</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Difficulty (1-5)
                  </label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                    className="form-select"
                  >
                    <option value="1">1 - Easy</option>
                    <option value="2">2 - Fair</option>
                    <option value="3">3 - Medium</option>
                    <option value="4">4 - Hard</option>
                    <option value="5">5 - Brutal</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Offer Details (if any)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ₹35 LPA or Pending"
                    value={formData.offerDetails}
                    onChange={(e) => setFormData({ ...formData, offerDetails: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Rounds Editor */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-primary)" }}>
                    Rounds Breakdown ({formData.rounds.length})
                  </label>
                  <button type="button" onClick={handleAddRoundField} className="btn-secondary" style={{ padding: "0.25rem 0.5rem", fontSize: "0.74rem" }}>
                    + Add Another Round
                  </button>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {formData.rounds.map((round, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "0.85rem",
                        borderRadius: "6px",
                        background: "#121622",
                        border: "1px solid var(--border-color)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.5rem",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--primary)" }}>
                          Round #{idx + 1}
                        </span>
                        {formData.rounds.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveRoundField(idx)}
                            style={{ background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "0.72rem" }}
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "0.5rem" }}>
                        <input
                          type="text"
                          placeholder="Round Title (e.g. Round 1: DSA / Coding)"
                          value={round.roundName}
                          onChange={(e) => handleRoundChange(idx, "roundName", e.target.value)}
                          className="form-input"
                          style={{ fontSize: "0.82rem" }}
                        />
                        <select
                          value={round.roundType}
                          onChange={(e) => handleRoundChange(idx, "roundType", e.target.value)}
                          className="form-select"
                          style={{ fontSize: "0.82rem" }}
                        >
                          <option value="Technical">Technical</option>
                          <option value="System Design">System Design</option>
                          <option value="Behavioral">Behavioral</option>
                          <option value="Online Assessment">Assessment</option>
                        </select>
                        <select
                          value={round.verdict}
                          onChange={(e) => handleRoundChange(idx, "verdict", e.target.value)}
                          className="form-select"
                          style={{ fontSize: "0.82rem" }}
                        >
                          <option value="Strong Hire">Strong Hire</option>
                          <option value="Hire">Hire</option>
                          <option value="Lean Hire">Lean Hire</option>
                          <option value="Cleared">Cleared</option>
                          <option value="No Hire">No Hire</option>
                        </select>
                      </div>

                      <textarea
                        rows={2}
                        placeholder="Questions asked in this round (one per line)..."
                        value={round.questionsText}
                        onChange={(e) => handleRoundChange(idx, "questionsText", e.target.value)}
                        className="form-input"
                        style={{ fontSize: "0.82rem", resize: "vertical" }}
                      />

                      <input
                        type="text"
                        placeholder="Feedback / Interviewer notes..."
                        value={round.feedback}
                        onChange={(e) => handleRoundChange(idx, "feedback", e.target.value)}
                        className="form-input"
                        style={{ fontSize: "0.82rem" }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Reflection & Key Takeaways */}
              <div>
                <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                  Overall Interview Experience & Reflection
                </label>
                <textarea
                  rows={2}
                  placeholder="How was the overall process, interviewer vibe, pace, expectations..."
                  value={formData.overallExperience}
                  onChange={(e) => setFormData({ ...formData, overallExperience: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Key Takeaways & Lessons
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Mistakes made, things to revise before next company..."
                    value={formData.keyTakeaways}
                    onChange={(e) => setFormData({ ...formData, keyTakeaways: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                    Recommended Prep Tips
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Specific blogs, topics, or question types to master..."
                    value={formData.preparationTips}
                    onChange={(e) => setFormData({ ...formData, preparationTips: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem", marginTop: "0.5rem" }}>
                <button type="button" onClick={() => setIsFullExpModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <CheckCircle2 size={15} /> Save Experience
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
