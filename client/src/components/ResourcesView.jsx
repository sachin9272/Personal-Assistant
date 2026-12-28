import React, { useState } from "react";
import {
  Bookmark,
  Plus,
  ExternalLink,
  Star,
  Search,
  Filter,
  Trash2,
  Tag,
  BookOpen,
  FolderArchive,
  CheckCircle2,
} from "lucide-react";

export default function ResourcesView({
  resources,
  onAddResource,
  onUpdateResource,
  onDeleteResource,
  onToggleFavorite,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    url: "",
    category: "System Design",
    type: "Article / Blog",
    tags: "",
    summary: "",
    status: "To Read",
  });

  const categories = [
    "All",
    "System Design",
    "DSA & Algorithms",
    "Frontend & React",
    "Backend & DevOps",
    "AI & Machine Learning",
    "Career & Interview",
    "Finance & Investing",
    "Health & Fitness",
    "General / Life",
  ];

  const types = ["Article / Blog", "Video", "GitHub Repo", "Documentation", "Cheat Sheet", "Paper / Book", "Tool"];

  const filtered = resources.filter((res) => {
    const matchesSearch =
      res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.summary?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.tags?.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase())) ||
      res.url?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === "All" || res.category === selectedCategory;

    let matchesStatus = true;
    if (selectedStatus === "Favorites") {
      matchesStatus = res.isFavorite;
    } else if (selectedStatus !== "All") {
      matchesStatus = res.status === selectedStatus;
    }

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.url.trim()) return;

    const tagsArray = formData.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    onAddResource({
      ...formData,
      tags: tagsArray,
      isFavorite: false,
    });

    setFormData({
      title: "",
      url: "",
      category: "System Design",
      type: "Article / Blog",
      tags: "",
      summary: "",
      status: "To Read",
    });
    setIsModalOpen(false);
  };

  const handleStatusChange = (res, newStatus) => {
    onUpdateResource(res._id, { status: newStatus });
  };

  const getStatusColor = (st) => {
    switch (st) {
      case "Archived / Mastered":
        return "#10b981";
      case "Reading":
        return "#38bdf8";
      default:
        return "#f59e0b";
    }
  };

  return (
    <div className="view-container" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            Knowledge Vault & Saved Articles
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Save and organize high-impact technical blogs, architectural articles, research papers, and guides.
          </p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn-primary">
          <Plus size={16} /> Save Resource
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-card" style={{ padding: "1rem 1.25rem", display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flex: 1, minWidth: "260px" }}>
          <Search size={16} color="var(--text-dim)" />
          <input
            type="text"
            placeholder="Search articles, tags, concepts, or URLs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ padding: "0.5rem 0.75rem" }}
          />
        </div>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", width: "100%", maxWidth: "auto" }}>
          {/* Status / Favorites Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="form-input"
            style={{ width: "auto", flex: "1 1 auto" }}
          >
            <option value="All">All Statuses</option>
            <option value="Favorites">⭐ Pinned / Favorites</option>
            <option value="To Read">To Read</option>
            <option value="Reading">Currently Reading</option>
            <option value="Archived / Mastered">Mastered / Archived</option>
          </select>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="form-input"
            style={{ width: "auto", flex: "1 1 auto" }}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Resources Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.25rem" }}>
        {filtered.length === 0 ? (
          <div className="glass-card" style={{ gridColumn: "1 / -1", padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
            No saved resources found matching your search.
          </div>
        ) : (
          filtered.map((item) => {
            const statusColor = getStatusColor(item.status);

            return (
              <div
                key={item._id}
                className="glass-card"
                style={{
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "1rem",
                  position: "relative",
                  borderLeft: `3px solid ${statusColor}`,
                }}
              >
                <div>
                  {/* Category and Badges */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.6rem" }}>
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                      <span className="badge badge-indigo">{item.category}</span>
                      <span className="badge badge-cyan">{item.type}</span>
                    </div>

                    <button
                      onClick={() => onToggleFavorite(item._id)}
                      style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        padding: "0.2rem",
                        color: item.isFavorite ? "#f59e0b" : "var(--text-dim)",
                      }}
                      title={item.isFavorite ? "Unpin Favorite" : "Pin to Favorites"}
                    >
                      <Star size={18} fill={item.isFavorite ? "#f59e0b" : "none"} />
                    </button>
                  </div>

                  {/* Title & Link */}
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, lineHeight: 1.4, marginBottom: "0.5rem" }}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: "#fff",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#818cf8")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
                    >
                      <span>{item.title}</span>
                      <ExternalLink size={14} style={{ flexShrink: 0 }} />
                    </a>
                  </h3>

                  {/* Summary / Notes */}
                  {item.summary && (
                    <p style={{ fontSize: "0.82rem", color: "#cbd5e1", lineHeight: 1.5, marginBottom: "0.75rem" }}>
                      {item.summary}
                    </p>
                  )}

                  {/* Tags */}
                  {item.tags && item.tags.length > 0 && (
                    <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
                      {item.tags.map((tag, i) => (
                        <span
                          key={i}
                          style={{
                            fontSize: "0.7rem",
                            color: "var(--text-dim)",
                            background: "rgba(255, 255, 255, 0.03)",
                            border: "1px solid var(--border-subtle)",
                            padding: "0.15rem 0.45rem",
                            borderRadius: "6px",
                          }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Controls */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
                  {/* Status Selector */}
                  <select
                    value={item.status}
                    onChange={(e) => handleStatusChange(item, e.target.value)}
                    style={{
                      background: `${statusColor}18`,
                      color: statusColor,
                      border: `1px solid ${statusColor}40`,
                      borderRadius: "6px",
                      padding: "0.3rem 0.6rem",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      outline: "none",
                      cursor: "pointer",
                    }}
                  >
                    <option value="To Read" style={{ background: "#0f172a", color: "#f59e0b" }}>To Read</option>
                    <option value="Reading" style={{ background: "#0f172a", color: "#38bdf8" }}>Reading</option>
                    <option value="Archived / Mastered" style={{ background: "#0f172a", color: "#10b981" }}>Mastered</option>
                  </select>

                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.75rem" }}
                    >
                      Read Now
                    </a>

                    <button
                      onClick={() => onDeleteResource(item._id)}
                      style={{ background: "transparent", border: "none", color: "var(--text-dim)", cursor: "pointer", padding: "0.3rem" }}
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Resource Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "520px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>
              Save to Knowledge Vault
            </h2>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Title / Article Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. How Kafka's Log Architecture Works"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Direct URL / Link *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://..."
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="form-input"
                  >
                    {categories.filter((c) => c !== "All").map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Content Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="form-input"
                  >
                    {types.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Tags (Comma separated)
                </label>
                <input
                  type="text"
                  placeholder="Distributed Systems, Kafka, Streaming"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Key Summary & Why It's Valuable
                </label>
                <textarea
                  rows={3}
                  placeholder="Crucial insights, core diagrams, or personal takeaways..."
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1rem" }}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save to Vault
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
