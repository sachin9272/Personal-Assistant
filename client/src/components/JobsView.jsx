import React, { useState, useEffect } from "react";
import {
  Briefcase,
  Plus,
  Building,
  MapPin,
  Calendar,
  ExternalLink,
  Trash2,
  ChevronRight,
  DollarSign,
  UserCheck,
  Radar,
  RefreshCw,
  Search,
  CheckCircle,
  Sparkles,
  BookmarkPlus,
} from "lucide-react";
import { fetchJobFeed, importJobToPipeline } from "../services/api";

export default function JobsView({ jobs, onAdd, onUpdate, onDelete, onRefreshAll, onNavigate }) {
  const [activeSubTab, setActiveSubTab] = useState("pipeline"); // "pipeline" or "radar"
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStageFilter, setSelectedStageFilter] = useState("All");

  // Scraper / Radar state
  const [feedJobs, setFeedJobs] = useState([]);
  const [feedLoading, setFeedLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoleFilter, setSelectedRoleFilter] = useState("All");
  const [importedJobIds, setImportedJobIds] = useState(new Set());

  // Form State for Manual Job Addition
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "Bengaluru / Hybrid",
    stage: "Applied",
    salaryRange: "₹30L - ₹40L CTC",
    jobUrl: "",
    referral: "",
    nextEventTitle: "",
    nextEventDate: "",
    notes: "",
  });

  const stages = [
    "Wishlist",
    "Applied",
    "Online Assessment",
    "Technical Round",
    "Managerial/HR",
    "Offer",
    "Rejected",
  ];

  const roleCategories = [
    "All",
    "Backend",
    "Frontend",
    "Fullstack",
    "Software Engineer",
    "DevOps",
    "AI",
  ];

  // Load feed on demand
  const loadFeed = async () => {
    setFeedLoading(true);
    try {
      const data = await fetchJobFeed({
        query: searchQuery,
        role: selectedRoleFilter,
        location: "All",
      });
      setFeedJobs(data);
    } catch (err) {
      console.error("Failed to load job feed", err);
    } finally {
      setFeedLoading(false);
    }
  };

  useEffect(() => {
    loadFeed();
  }, [selectedRoleFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadFeed();
  };

  const handleImportScrapedJob = async (scrapedJob) => {
    try {
      await importJobToPipeline({
        company: scrapedJob.company,
        role: scrapedJob.role,
        location: scrapedJob.location,
        salaryRange: scrapedJob.salaryRange,
        jobUrl: scrapedJob.jobUrl,
        tags: scrapedJob.tags,
        stage: "Wishlist",
        notes: scrapedJob.description,
      });
      setImportedJobIds((prev) => new Set(prev).add(scrapedJob.id));
      if (onRefreshAll) onRefreshAll();
    } catch (err) {
      console.error("Failed to import job", err);
    }
  };

  const filteredJobs = jobs.filter(
    (j) => selectedStageFilter === "All" || j.stage === selectedStageFilter
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company.trim() || !formData.role.trim()) return;
    onAdd(formData);
    setFormData({
      company: "",
      role: "",
      location: "Bengaluru / Hybrid",
      stage: "Applied",
      salaryRange: "₹30L - ₹40L CTC",
      jobUrl: "",
      referral: "",
      nextEventTitle: "",
      nextEventDate: "",
      notes: "",
    });
    setIsModalOpen(false);
  };

  const handleAdvanceStage = (job) => {
    const currentIndex = stages.indexOf(job.stage);
    if (currentIndex < stages.length - 2) {
      onUpdate(job._id, { stage: stages[currentIndex + 1] });
    }
  };

  const getStageColor = (stage) => {
    switch (stage) {
      case "Offer":
        return "#10b981";
      case "Technical Round":
      case "Managerial/HR":
        return "#6366f1";
      case "Online Assessment":
        return "#0ea5e9";
      case "Applied":
        return "#f59e0b";
      case "Rejected":
        return "#f43f5e";
      default:
        return "#94a3b8";
    }
  };

  return (
    <div className="view-container" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            Job Applications & Pipeline
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Track application stages, scrape daily tech opportunities, and prepare for interviews.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.6rem" }}>
          <button
            onClick={() => setActiveSubTab(activeSubTab === "radar" ? "pipeline" : "radar")}
            className="btn-secondary"
          >
            <Radar size={15} />
            <span>{activeSubTab === "radar" ? "View Active Pipeline" : "Daily Job Feed"}</span>
          </button>

          <button onClick={() => setIsModalOpen(true)} className="btn-primary">
            <Plus size={15} /> Add Application
          </button>
        </div>
      </div>

      {/* Sub Tab Switcher Pills */}
      <div style={{ display: "flex", gap: "0.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.75rem", flexWrap: "wrap" }}>
        <button
          onClick={() => setActiveSubTab("pipeline")}
          className="btn-secondary"
          style={{
            padding: "0.4rem 0.9rem",
            fontSize: "0.82rem",
            background: activeSubTab === "pipeline" ? "var(--primary)" : "transparent",
            color: activeSubTab === "pipeline" ? "#fff" : "var(--text-secondary)",
            borderColor: activeSubTab === "pipeline" ? "var(--primary)" : "var(--border-color)",
          }}
        >
          Active Pipeline ({jobs.length})
        </button>
        <button
          onClick={() => setActiveSubTab("radar")}
          className="btn-secondary"
          style={{
            padding: "0.4rem 0.9rem",
            fontSize: "0.82rem",
            background: activeSubTab === "radar" ? "var(--primary)" : "transparent",
            color: activeSubTab === "radar" ? "#fff" : "var(--text-secondary)",
            borderColor: activeSubTab === "radar" ? "var(--primary)" : "var(--border-color)",
          }}
        >
          Daily Job Feed ({feedJobs.length})
        </button>
        {onNavigate && (
          <button
            onClick={() => onNavigate("interviews")}
            className="btn-secondary"
            style={{
              padding: "0.4rem 0.9rem",
              fontSize: "0.82rem",
              color: "var(--text-secondary)",
            }}
          >
            Interview Archive →
          </button>
        )}
      </div>

      {/* --- SUB TAB 1: DAILY SCRAPED RADAR --- */}
      {activeSubTab === "radar" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {/* Radar Search and Filter Bar */}
          <div className="glass-card" style={{ padding: "1rem 1.25rem", display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
            <form onSubmit={handleSearchSubmit} style={{ display: "flex", alignItems: "center", gap: "0.75rem", flex: 1, minWidth: "260px" }}>
              <Search size={16} color="var(--text-dim)" />
              <input
                type="text"
                placeholder="Search live jobs by company, role (e.g. Backend, React, Go)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input"
                style={{ padding: "0.45rem 0.75rem" }}
              />
            </form>

            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", alignItems: "center" }}>
              <select
                value={selectedRoleFilter}
                onChange={(e) => setSelectedRoleFilter(e.target.value)}
                className="form-input"
                style={{ width: "auto" }}
              >
                {roleCategories.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>

              <button
                onClick={loadFeed}
                disabled={feedLoading}
                className="btn-secondary"
                style={{ padding: "0.45rem 0.85rem", fontSize: "0.8rem" }}
                title="Refresh Live Scraper"
              >
                <RefreshCw size={14} className={feedLoading ? "animate-spin" : ""} />
                <span>{feedLoading ? "Scraping..." : "Live Refresh"}</span>
              </button>
            </div>
          </div>

          {/* Info Banner */}
          <div style={{ padding: "0.75rem 1rem", borderRadius: "8px", background: "rgba(99, 102, 241, 0.08)", border: "1px solid rgba(99, 102, 241, 0.2)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.82rem", color: "#c7d2fe" }}>
              <Sparkles size={16} color="#818cf8" />
              <span>Live job feed aggregated from Indian tech unicorns and global remote engineering boards.</span>
            </div>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
              {feedJobs.length} opportunities matched
            </span>
          </div>

          {/* Scraped Jobs Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "1.25rem" }}>
            {feedLoading ? (
              <div className="glass-card" style={{ gridColumn: "1 / -1", padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
                Scraping latest verified developer postings...
              </div>
            ) : feedJobs.length === 0 ? (
              <div className="glass-card" style={{ gridColumn: "1 / -1", padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
                No scraped jobs matching current search filter. Try clearing query or switching category.
              </div>
            ) : (
              feedJobs.map((item) => {
                const isImported = importedJobIds.has(item.id);
                return (
                  <div
                    key={item.id}
                    className="glass-card"
                    style={{
                      padding: "1.5rem",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "1rem",
                      borderTop: "3px solid #6366f1",
                    }}
                  >
                    <div>
                      {/* Company & Match Badge */}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.4rem" }}>
                        <div>
                          <div style={{ fontSize: "1.15rem", fontWeight: 700, color: "#fff" }}>
                            {item.company}
                          </div>
                          <div style={{ fontSize: "0.72rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                            {item.source} • {item.postedDate}
                          </div>
                        </div>

                        <span className="badge badge-easy">
                          {item.matchScore}% Match
                        </span>
                      </div>

                      {/* Role Title */}
                      <h3 style={{ fontSize: "0.98rem", fontWeight: 600, color: "#e2e8f0", margin: "0.4rem 0 0.6rem", lineHeight: 1.4 }}>
                        {item.role}
                      </h3>

                      {/* Location & Salary */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                          <MapPin size={13} color="var(--text-dim)" />
                          <span>{item.location}</span>
                        </div>
                        {item.salaryRange && (
                          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "#34d399", fontWeight: 600 }}>
                            <DollarSign size={13} />
                            <span>{item.salaryRange}</span>
                          </div>
                        )}
                      </div>

                      {/* Tech Tags */}
                      {item.tags && item.tags.length > 0 && (
                        <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
                          {item.tags.map((tag, i) => (
                            <span key={i} className="badge badge-indigo" style={{ fontSize: "0.68rem" }}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Description Snippet */}
                      {item.description && (
                        <p style={{ fontSize: "0.78rem", color: "#94a3b8", lineHeight: 1.5 }}>
                          {item.description}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
                      <a
                        href={item.jobUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary"
                        style={{ padding: "0.4rem 0.75rem", fontSize: "0.76rem" }}
                      >
                        <ExternalLink size={13} /> Apply on Site
                      </a>

                      <button
                        onClick={() => handleImportScrapedJob(item)}
                        disabled={isImported}
                        className={isImported ? "btn-secondary" : "btn-primary"}
                        style={{
                          padding: "0.4rem 0.85rem",
                          fontSize: "0.76rem",
                          background: isImported ? "rgba(16, 185, 129, 0.12)" : undefined,
                          color: isImported ? "#34d399" : undefined,
                          borderColor: isImported ? "rgba(16, 185, 129, 0.3)" : undefined,
                        }}
                      >
                        {isImported ? (
                          <>
                            <CheckCircle size={14} /> In Pipeline
                          </>
                        ) : (
                          <>
                            <BookmarkPlus size={14} /> + Save to Pipeline
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* --- SUB TAB 2: ACTIVE PIPELINE TRACKER --- */}
      {activeSubTab === "pipeline" && (
        <>
          {/* Stage Filter Tabs */}
          <div style={{ display: "flex", gap: "0.5rem", overflowX: "auto", paddingBottom: "0.5rem" }}>
            <button
              onClick={() => setSelectedStageFilter("All")}
              className="btn-secondary"
              style={{
                background: selectedStageFilter === "All" ? "rgba(99, 102, 241, 0.15)" : "#181f2f",
                borderColor: selectedStageFilter === "All" ? "#6366f1" : "var(--border-subtle)",
                fontSize: "0.8rem",
              }}
            >
              All ({jobs.length})
            </button>
            {stages.map((stg) => {
              const count = jobs.filter((j) => j.stage === stg).length;
              const isSelected = selectedStageFilter === stg;
              return (
                <button
                  key={stg}
                  onClick={() => setSelectedStageFilter(stg)}
                  className="btn-secondary"
                  style={{
                    background: isSelected ? "rgba(99, 102, 241, 0.15)" : "#181f2f",
                    borderColor: isSelected ? "#6366f1" : "var(--border-subtle)",
                    fontSize: "0.8rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  {stg} ({count})
                </button>
              );
            })}
          </div>

          {/* Applications Cards Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.25rem" }}>
            {filteredJobs.length === 0 ? (
              <div className="glass-card" style={{ gridColumn: "1 / -1", padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
                No active applications in this stage. Explore the <strong style={{ color: "#818cf8", cursor: "pointer" }} onClick={() => setActiveSubTab("radar")}>Daily Job Radar</strong> to add openings!
              </div>
            ) : (
              filteredJobs.map((job) => {
                const stageColor = getStageColor(job.stage);
                return (
                  <div
                    key={job._id}
                    className="glass-card"
                    style={{
                      padding: "1.5rem",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "1rem",
                      borderTop: `3px solid ${stageColor}`,
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                        <div>
                          <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#fff" }}>
                            {job.company}
                          </h3>
                          <div style={{ fontSize: "0.88rem", fontWeight: 500, color: "#818cf8" }}>
                            {job.role}
                          </div>
                        </div>

                        <span
                          className="badge"
                          style={{
                            background: `${stageColor}18`,
                            color: stageColor,
                            border: `1px solid ${stageColor}35`,
                          }}
                        >
                          {job.stage}
                        </span>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem", marginTop: "0.75rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                          <MapPin size={13} color="var(--text-dim)" />
                          <span>{job.location}</span>
                        </div>

                        {job.salaryRange && (
                          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "#34d399", fontWeight: 600 }}>
                            <DollarSign size={13} />
                            <span>{job.salaryRange}</span>
                          </div>
                        )}

                        {job.referral && (
                          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                            <UserCheck size={13} color="#a855f7" />
                            <span>{job.referral}</span>
                          </div>
                        )}

                        {job.nextEventTitle && (
                          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "#fbbf24", fontWeight: 600, background: "rgba(245, 158, 11, 0.08)", padding: "0.3rem 0.5rem", borderRadius: "6px", marginTop: "0.25rem" }}>
                            <Calendar size={13} />
                            <span>{job.nextEventTitle}</span>
                          </div>
                        )}
                      </div>

                      {job.notes && (
                        <div style={{ marginTop: "0.85rem", padding: "0.6rem 0.8rem", borderRadius: "8px", background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border-subtle)", fontSize: "0.78rem", color: "#cbd5e1" }}>
                          {job.notes}
                        </div>
                      )}
                    </div>

                    {/* Footer Controls */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        {job.jobUrl && (
                          <a href={job.jobUrl} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: "0.35rem 0.65rem", fontSize: "0.75rem" }}>
                            <ExternalLink size={13} /> Link
                          </a>
                        )}
                        <button
                          onClick={() => onDelete(job._id)}
                          style={{ background: "transparent", border: "none", color: "var(--text-dim)", cursor: "pointer", padding: "0.35rem" }}
                          title="Delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {job.stage !== "Offer" && job.stage !== "Rejected" && (
                        <button
                          onClick={() => handleAdvanceStage(job)}
                          className="btn-primary"
                          style={{ padding: "0.38rem 0.75rem", fontSize: "0.75rem" }}
                        >
                          Advance <ChevronRight size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}

      {/* Manual Add Job Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "520px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>
              Add Job Application
            </h2>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Google"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Role Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SDE-2 Backend"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Initial Stage
                  </label>
                  <select
                    value={formData.stage}
                    onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                    className="form-input"
                  >
                    {stages.map((stg) => (
                      <option key={stg} value={stg}>{stg}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    CTC / Salary Range
                  </label>
                  <input
                    type="text"
                    placeholder="₹35L - ₹45L CTC"
                    value={formData.salaryRange}
                    onChange={(e) => setFormData({ ...formData, salaryRange: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="Remote / Bengaluru"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Job URL / Link
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={formData.jobUrl}
                    onChange={(e) => setFormData({ ...formData, jobUrl: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Referral / Sourcing Note
                </label>
                <input
                  type="text"
                  placeholder="Referred by college senior"
                  value={formData.referral}
                  onChange={(e) => setFormData({ ...formData, referral: e.target.value })}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Notes & Prep
                </label>
                <textarea
                  rows={2}
                  placeholder="Focus on Kafka, distributed cache & concurrency questions..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="form-input"
                />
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
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
