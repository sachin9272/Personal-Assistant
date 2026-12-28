import React, { useState } from "react";
import {
  Mail,
  Plus,
  Send,
  Clock,
  CheckCircle2,
  Calendar,
  Building,
  User,
  ExternalLink,
  Trash2,
  Copy,
  Users,
  Sparkles,
  FileText,
  AlertCircle,
  Inbox,
} from "lucide-react";

export default function OutreachView({
  contacts = [],
  emailLogs = [],
  onAddContact,
  onBulkAddContacts,
  onDeleteContact,
  onSendEmail,
  onScheduleEmail,
  onCancelScheduledEmail,
}) {
  const [activeTab, setActiveTab] = useState("contacts"); // "contacts" or "queue"
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [isComposeModalOpen, setIsComposeModalOpen] = useState(false);

  // Single Contact Form
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    company: "",
    role: "Software Engineer",
    linkedinUrl: "",
    notes: "",
  });

  // Bulk Import Form
  const [bulkText, setBulkText] = useState("");

  // Compose & Schedule Form
  const [composeRecipients, setComposeRecipients] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState("pitch");
  const [composeSubject, setComposeSubject] = useState(
    "Application: {{role}} | Fullstack & Distributed Systems Engineer"
  );
  const [composeBody, setComposeBody] = useState(
    `Hi {{name}},\n\nI noticed you are leading talent sourcing for engineering roles at {{company}}. I have been following {{company}}'s recent product milestones and would love to explore opportunities for the {{role}} position.\n\nMy background is centered on scalable backend architectures, distributed caching, and clean modern web applications. You can review my code and projects here:\n• GitHub: https://github.com\n• Portfolio: https://portfolio.dev\n\nI would welcome 10 minutes to discuss how my skillset can drive impact on your team. Attached is my resume for your review.\n\nBest regards,\nCandidate\nLinkedIn: {{linkedin}}`
  );
  const [dispatchMode, setDispatchMode] = useState("now"); // "now" or "schedule"
  const [scheduledDateTime, setScheduledDateTime] = useState(
    new Date(Date.now() + 86400000).toISOString().slice(0, 16)
  );

  const templates = {
    pitch: {
      name: "High-Impact Engineering Pitch",
      subject: "Application: {{role}} | Fullstack & Distributed Systems Engineer",
      body: `Hi {{name}},\n\nI noticed you are leading talent sourcing for engineering roles at {{company}}. I have been following {{company}}'s recent engineering work and would love to explore opportunities for the {{role}} position.\n\nMy background is centered on scalable backend architectures, distributed caching, and clean modern web applications. You can review my code and projects here:\n• GitHub: https://github.com\n• Portfolio: https://portfolio.dev\n\nI would welcome 10 minutes to discuss how my skillset can drive impact on your team.\n\nBest regards,\nCandidate`,
    },
    referral: {
      name: "Coffee Chat & Referral Request",
      subject: "{{role}} role at {{company}} - Quick question",
      body: `Hi {{name}},\n\nHope your week is going great! I came across your LinkedIn profile while researching {{company}}'s engineering culture and high-scale systems.\n\nI am actively applying for the {{role}} position and would love to ask 2 quick questions about how your team approaches distributed architecture, or see if a referral would be possible.\n\nWould you have 5 minutes for a brief chat this week?\n\nThank you,\nCandidate`,
    },
    followup: {
      name: "Gentle LinkedIn Follow-up",
      subject: "Following up: {{role}} opportunity at {{company}}",
      body: `Hi {{name}},\n\nFollowing up on my previous note regarding the {{role}} opening at {{company}}. I know your inbox is constantly busy, so I wanted to re-surface my interest.\n\nI remain very enthusiastic about {{company}}'s technical roadmap and would be thrilled to connect whenever convenient.\n\nWarm regards,\nCandidate`,
    },
  };

  const handleTemplateChange = (key) => {
    setSelectedTemplate(key);
    if (templates[key]) {
      setComposeSubject(templates[key].subject);
      setComposeBody(templates[key].body);
    }
  };

  const handleOpenComposeForSingle = (contact) => {
    setComposeRecipients([contact]);
    setIsComposeModalOpen(true);
  };

  const handleOpenComposeForBulk = (targetRecipients) => {
    setComposeRecipients(targetRecipients);
    setIsComposeModalOpen(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.email.trim()) return;
    onAddContact(contactForm);
    setContactForm({
      name: "",
      email: "",
      company: "",
      role: "Software Engineer",
      linkedinUrl: "",
      notes: "",
    });
    setIsAddModalOpen(false);
  };

  const handleBulkSubmit = (e) => {
    e.preventDefault();
    if (!bulkText.trim()) return;

    // Parses lines: "Name, email, company, role" OR simply raw emails
    const lines = bulkText.split("\n").filter((l) => l.trim().length > 0);
    const parsed = lines
      .map((line) => {
        const parts = line.split(",").map((p) => p.trim());
        if (parts.length >= 2 && parts[1].includes("@")) {
          return {
            name: parts[0] || "Hiring Manager",
            email: parts[1],
            company: parts[2] || "Tech Company",
            role: parts[3] || "Software Engineer",
          };
        } else {
          // Find any email regex in line
          const emailMatch = line.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/);
          if (emailMatch) {
            return {
              name: "Hiring Lead",
              email: emailMatch[0],
              company: "LinkedIn Lead",
              role: "Software Engineer",
            };
          }
        }
        return null;
      })
      .filter(Boolean);

    if (parsed.length > 0) {
      onBulkAddContacts(parsed);
    }
    setBulkText("");
    setIsBulkModalOpen(false);
  };

  const handleSendOrSchedule = (e) => {
    e.preventDefault();
    if (composeRecipients.length === 0) {
      alert("Please select at least one recipient.");
      return;
    }

    if (dispatchMode === "now") {
      onSendEmail({
        recipients: composeRecipients,
        subject: composeSubject,
        body: composeBody,
      });
    } else {
      onScheduleEmail({
        recipients: composeRecipients,
        subject: composeSubject,
        body: composeBody,
        scheduledFor: new Date(scheduledDateTime).toISOString(),
      });
    }

    setIsComposeModalOpen(false);
  };

  const generateGmailWebUrl = (contact) => {
    const sub = composeSubject
      .replace(/{{name}}/g, contact.name || "Hiring Manager")
      .replace(/{{company}}/g, contact.company || "Your Team")
      .replace(/{{role}}/g, contact.role || "Software Engineer");

    const bod = composeBody
      .replace(/{{name}}/g, contact.name || "Hiring Manager")
      .replace(/{{company}}/g, contact.company || "Your Team")
      .replace(/{{role}}/g, contact.role || "Software Engineer");

    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      contact.email
    )}&su=${encodeURIComponent(sub)}&body=${encodeURIComponent(bod)}`;
  };

  const filteredContacts = contacts.filter((c) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      c.name?.toLowerCase().includes(q) ||
      c.company?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.role?.toLowerCase().includes(q);

    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const uncontactedContacts = contacts.filter((c) => c.status === "Uncontacted");
  const scheduledCount = emailLogs.filter((e) => e.status === "scheduled").length;
  const sentCount = emailLogs.filter((e) => e.status === "sent").length;

  return (
    <div className="view-container" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            Recruiter Outreach & Cold Mail
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Manage LinkedIn recruiter contacts, schedule personalized email outreach, and track follow-ups.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
          <button onClick={() => setIsBulkModalOpen(true)} className="btn-secondary">
            <Users size={15} /> Paste LinkedIn List
          </button>
          <button onClick={() => setIsAddModalOpen(true)} className="btn-secondary">
            <Plus size={15} /> Add Contact
          </button>
          <button
            onClick={() => handleOpenComposeForBulk(uncontactedContacts.length > 0 ? uncontactedContacts : contacts)}
            className="btn-primary"
          >
            <Send size={15} /> Broadcast Mail
          </button>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.35rem" }}>
            Total Recruiter Directory
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#fff" }}>
            {contacts.length}
          </div>
          <div style={{ fontSize: "0.74rem", color: "#818cf8", marginTop: "0.35rem" }}>
            {uncontactedContacts.length} uncontacted leads
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.35rem" }}>
            Scheduled In Flight
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#fbbf24" }}>
            {scheduledCount}
          </div>
          <div style={{ fontSize: "0.74rem", color: "var(--text-dim)", marginTop: "0.35rem" }}>
            Auto-dispatched via background queue
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "0.35rem" }}>
            Dispatched Emails
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#10b981" }}>
            {sentCount}
          </div>
          <div style={{ fontSize: "0.74rem", color: "var(--text-dim)", marginTop: "0.35rem" }}>
            Direct inbox deliveries
          </div>
        </div>
      </div>

      {/* Tabs Switcher: Directory vs Scheduled Queue */}
      <div style={{ display: "flex", gap: "0.5rem", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "0.75rem" }}>
        <button
          onClick={() => setActiveTab("contacts")}
          style={{
            padding: "0.45rem 1rem",
            borderRadius: "6px",
            border: "none",
            fontSize: "0.84rem",
            fontWeight: 600,
            cursor: "pointer",
            background: activeTab === "contacts" ? "#1e2638" : "transparent",
            color: activeTab === "contacts" ? "#fff" : "var(--text-muted)",
          }}
        >
          Recruiter Contacts ({contacts.length})
        </button>
        <button
          onClick={() => setActiveTab("queue")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            padding: "0.45rem 1rem",
            borderRadius: "6px",
            border: "none",
            fontSize: "0.84rem",
            fontWeight: 600,
            cursor: "pointer",
            background: activeTab === "queue" ? "#1e2638" : "transparent",
            color: activeTab === "queue" ? "#818cf8" : "var(--text-muted)",
          }}
        >
          <Clock size={14} />
          <span>Scheduled Queue & Logs ({emailLogs.length})</span>
        </button>
      </div>

      {/* --- TAB 1: RECRUITER CONTACTS DIRECTORY --- */}
      {activeTab === "contacts" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {/* Search & Filter Bar */}
          <div className="glass-card" style={{ padding: "1rem 1.25rem", display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flex: 1, minWidth: "260px" }}>
              <Mail size={16} color="var(--text-dim)" />
              <input
                type="text"
                placeholder="Search recruiters by name, company, role, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                style={{ padding: "0.45rem 0.75rem" }}
              />
            </div>

            <div style={{ display: "flex", gap: "0.6rem" }}>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="form-input"
                style={{ width: "auto" }}
              >
                <option value="All">All Statuses</option>
                <option value="Uncontacted">Uncontacted</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Sent">Sent</option>
                <option value="Replied">Replied</option>
              </select>
            </div>
          </div>

          {/* Contacts Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "1.25rem" }}>
            {filteredContacts.length === 0 ? (
              <div className="glass-card" style={{ gridColumn: "1 / -1", padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
                No recruiter contacts found. Click <strong>+ Add Contact</strong> or <strong>Paste LinkedIn List</strong> to begin.
              </div>
            ) : (
              filteredContacts.map((contact) => {
                const isSent = contact.status === "Sent";
                const isSched = contact.status === "Scheduled";

                return (
                  <div
                    key={contact._id}
                    className="glass-card"
                    style={{
                      padding: "1.5rem",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "1rem",
                      borderLeft: isSent
                        ? "3px solid #10b981"
                        : isSched
                        ? "3px solid #f59e0b"
                        : "3px solid #6366f1",
                    }}
                  >
                    <div>
                      {/* Name & Company */}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                        <div>
                          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#fff" }}>
                            {contact.name}
                          </h3>
                          <div style={{ fontSize: "0.85rem", color: "var(--accent-indigo)", fontWeight: 600 }}>
                            {contact.company} • {contact.role}
                          </div>
                        </div>

                        <span
                          className={`badge ${
                            isSent ? "badge-easy" : isSched ? "badge-medium" : "badge-indigo"
                          }`}
                        >
                          {contact.status}
                        </span>
                      </div>

                      {/* Email Pill */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "rgba(255, 255, 255, 0.03)",
                          border: "1px solid var(--border-subtle)",
                          padding: "0.45rem 0.75rem",
                          borderRadius: "6px",
                          margin: "0.6rem 0",
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.78rem",
                          color: "#cbd5e1",
                        }}
                      >
                        <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{contact.email}</span>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(contact.email);
                            alert("Copied email: " + contact.email);
                          }}
                          style={{ background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer" }}
                          title="Copy Email"
                        >
                          <Copy size={13} />
                        </button>
                      </div>

                      {/* Notes / Sourcing */}
                      {contact.notes && (
                        <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontStyle: "italic", lineHeight: 1.4 }}>
                          "{contact.notes}"
                        </p>
                      )}
                    </div>

                    {/* Footer Actions */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
                      <div style={{ display: "flex", gap: "0.4rem" }}>
                        {contact.linkedinUrl && (
                          <a
                            href={contact.linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-secondary"
                            style={{ padding: "0.35rem 0.6rem", fontSize: "0.74rem" }}
                            title="LinkedIn Profile"
                          >
                            <ExternalLink size={13} /> Profile
                          </a>
                        )}

                        <a
                          href={generateGmailWebUrl(contact)}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-secondary"
                          style={{ padding: "0.35rem 0.65rem", fontSize: "0.74rem" }}
                          title="Open directly in browser Gmail tab"
                        >
                          Gmail Web
                        </a>

                        <button
                          onClick={() => onDeleteContact(contact._id)}
                          style={{ background: "transparent", border: "none", color: "var(--text-dim)", cursor: "pointer", padding: "0.35rem" }}
                          title="Delete Contact"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <button
                        onClick={() => handleOpenComposeForSingle(contact)}
                        className="btn-primary"
                        style={{ padding: "0.38rem 0.8rem", fontSize: "0.76rem" }}
                      >
                        <Send size={13} /> Dispatch
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* --- TAB 2: SCHEDULED QUEUE & SENT LOGS --- */}
      {activeTab === "queue" && (
        <div className="glass-card" style={{ padding: "1rem", overflowX: "auto" }}>
          {emailLogs.length === 0 ? (
            <div style={{ padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
              No scheduled or sent emails logged yet. Click <strong>Broadcast Mail</strong> to queue your first outreach batch.
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.85rem" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-subtle)", color: "var(--text-muted)", fontSize: "0.74rem", textTransform: "uppercase" }}>
                  <th style={{ padding: "0.85rem 1rem" }}>Recipient</th>
                  <th style={{ padding: "0.85rem 1rem" }}>Company</th>
                  <th style={{ padding: "0.85rem 1rem" }}>Subject</th>
                  <th style={{ padding: "0.85rem 1rem" }}>Status</th>
                  <th style={{ padding: "0.85rem 1rem" }}>Target / Sent Time</th>
                  <th style={{ padding: "0.85rem 1rem", textAlign: "center" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {emailLogs.map((log) => {
                  const isScheduled = log.status === "scheduled";
                  const targetTimeStr = new Date(
                    isScheduled ? log.scheduledFor : log.sentAt || log.createdAt
                  ).toLocaleString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  });

                  return (
                    <tr key={log._id} style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.03)" }}>
                      <td style={{ padding: "0.85rem 1rem", fontWeight: 600, color: "#fff" }}>
                        {log.recipientName || "Hiring Lead"}
                        <div style={{ fontSize: "0.74rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                          {log.recipientEmail}
                        </div>
                      </td>
                      <td style={{ padding: "0.85rem 1rem" }}>{log.company}</td>
                      <td style={{ padding: "0.85rem 1rem", color: "#cbd5e1", maxWidth: "300px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {log.subject}
                      </td>
                      <td style={{ padding: "0.85rem 1rem" }}>
                        <span className={`badge ${isScheduled ? "badge-medium" : "badge-easy"}`}>
                          {log.status}
                        </span>
                      </td>
                      <td style={{ padding: "0.85rem 1rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}>
                        {targetTimeStr}
                      </td>
                      <td style={{ padding: "0.85rem 1rem", textAlign: "center" }}>
                        {isScheduled && (
                          <button
                            onClick={() => onCancelScheduledEmail(log._id)}
                            style={{ background: "none", border: "none", color: "#fb7185", cursor: "pointer", fontSize: "0.75rem", fontWeight: 600 }}
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* --- MODAL 1: ADD SINGLE RECRUITER --- */}
      {isAddModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "480px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>
              Add Recruiter Lead
            </h2>

            <form onSubmit={handleAddSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Recruiter / Hiring Manager Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Recruiter Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. john.recruiter@google.com"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Company
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Google"
                    value={contactForm.company}
                    onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Role Hiring For
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SDE-2 Backend"
                    value={contactForm.role}
                    onChange={(e) => setContactForm({ ...contactForm, role: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  placeholder="https://linkedin.com/in/..."
                  value={contactForm.linkedinUrl}
                  onChange={(e) => setContactForm({ ...contactForm, linkedinUrl: e.target.value })}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Sourcing Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Posted on LinkedIn looking for Golang engineers..."
                  value={contactForm.notes}
                  onChange={(e) => setContactForm({ ...contactForm, notes: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1rem" }}>
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Contact
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL 2: BULK IMPORT LINKEDIN EMAILS --- */}
      {isBulkModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "540px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem" }}>
              Batch Import LinkedIn Leads
            </h2>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
              Paste comma-separated recruiter details or simply raw text containing emails. The parser will extract all emails automatically.
            </p>

            <form onSubmit={handleBulkSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <textarea
                rows={7}
                required
                placeholder={`Format 1: Name, Email, Company, Role\nPriya, priya@google.com, Google, SDE-2\n\nFormat 2: Just paste raw lines\nsarah@stripe.com\narjun.v@razorpay.com`}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                className="form-input"
                style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}
              />

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "0.5rem" }}>
                <button type="button" onClick={() => setIsBulkModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Import All Leads
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL 3: COMPOSE & SCHEDULE EMAIL DISPATCHER --- */}
      {isComposeModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "600px", padding: "1.75rem", background: "#0f172a" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
              <div>
                <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>
                  Recruiter Outreach Dispatcher
                </h2>
                <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                  Broadcasting to {composeRecipients.length} candidate recruiter{composeRecipients.length > 1 ? "s" : ""}
                </div>
              </div>

              <span className="badge badge-indigo">Auto-Personalized</span>
            </div>

            <form onSubmit={handleSendOrSchedule} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {/* Template selector */}
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Proven Outreach Template
                </label>
                <select
                  value={selectedTemplate}
                  onChange={(e) => handleTemplateChange(e.target.value)}
                  className="form-input"
                >
                  <option value="pitch">High-Impact Engineering Pitch (Top Recommended)</option>
                  <option value="referral">Coffee Chat & Referral Request</option>
                  <option value="followup">Gentle LinkedIn Follow-up</option>
                </select>
              </div>

              {/* Subject */}
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Email Subject (supports {"{{company}}"} and {"{{role}}"})
                </label>
                <input
                  type="text"
                  required
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  className="form-input"
                />
              </div>

              {/* Body */}
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Email Body (supports {"{{name}}"}, {"{{company}}"}, {"{{role}}"})
                </label>
                <textarea
                  rows={8}
                  required
                  value={composeBody}
                  onChange={(e) => setComposeBody(e.target.value)}
                  className="form-input"
                  style={{ fontSize: "0.84rem", lineHeight: 1.5 }}
                />
              </div>

              {/* Timing Options */}
              <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "1rem", borderRadius: "8px", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#fff", marginBottom: "0.5rem" }}>
                  Dispatch Schedule
                </div>

                <div style={{ display: "flex", gap: "1rem", marginBottom: "0.75rem" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.82rem", cursor: "pointer" }}>
                    <input
                      type="radio"
                      name="dispatchMode"
                      value="now"
                      checked={dispatchMode === "now"}
                      onChange={() => setDispatchMode("now")}
                    />
                    <span>Send Right Now</span>
                  </label>

                  <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.82rem", cursor: "pointer" }}>
                    <input
                      type="radio"
                      name="dispatchMode"
                      value="schedule"
                      checked={dispatchMode === "schedule"}
                      onChange={() => setDispatchMode("schedule")}
                    />
                    <span>Schedule for High-Open Time</span>
                  </label>
                </div>

                {dispatchMode === "schedule" && (
                  <div>
                    <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "0.25rem" }}>
                      Target Date & Time (e.g. Tuesday at 9:30 AM)
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={scheduledDateTime}
                      onChange={(e) => setScheduledDateTime(e.target.value)}
                      className="form-input"
                      style={{ maxWidth: "260px" }}
                    />
                  </div>
                )}
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "0.5rem" }}>
                <button type="button" onClick={() => setIsComposeModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {dispatchMode === "now" ? (
                    <>
                      <Send size={15} /> Send to {composeRecipients.length} Recruiter{composeRecipients.length > 1 ? "s" : ""}
                    </>
                  ) : (
                    <>
                      <Clock size={15} /> Schedule Dispatch Queue
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
