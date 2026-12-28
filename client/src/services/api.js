const API_BASE = "http://localhost:8000/api";

export const fetchSummary = async () => {
  const res = await fetch(`${API_BASE}/summary`);
  if (!res.ok) throw new Error("Failed to fetch summary");
  return res.json();
};

export const fetchDsa = async () => {
  const res = await fetch(`${API_BASE}/dsa`);
  return res.json();
};

export const addDsaProblem = async (data) => {
  const res = await fetch(`${API_BASE}/dsa`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteDsaProblem = async (id) => {
  const res = await fetch(`${API_BASE}/dsa/${id}`, { method: "DELETE" });
  return res.json();
};

export const updateDsaProblem = async (id, data) => {
  const res = await fetch(`${API_BASE}/dsa/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const fetchJobs = async () => {
  const res = await fetch(`${API_BASE}/jobs`);
  return res.json();
};

export const addJob = async (data) => {
  const res = await fetch(`${API_BASE}/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateJob = async (id, data) => {
  const res = await fetch(`${API_BASE}/jobs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteJob = async (id) => {
  const res = await fetch(`${API_BASE}/jobs/${id}`, { method: "DELETE" });
  return res.json();
};

export const fetchJobFeed = async ({ query = "", role = "All", location = "All" } = {}) => {
  const params = new URLSearchParams({ query, role, location });
  const res = await fetch(`${API_BASE}/jobs/feed?${params.toString()}`);
  return res.json();
};

export const importJobToPipeline = async (jobData) => {
  const res = await fetch(`${API_BASE}/jobs/import`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jobData),
  });
  return res.json();
};

export const fetchFinance = async () => {
  const res = await fetch(`${API_BASE}/finance`);
  return res.json();
};

export const addTransaction = async (data) => {
  const res = await fetch(`${API_BASE}/finance/transaction`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteTransaction = async (id) => {
  const res = await fetch(`${API_BASE}/finance/transaction/${id}`, { method: "DELETE" });
  return res.json();
};

export const addGoal = async (data) => {
  const res = await fetch(`${API_BASE}/finance/goal`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateGoal = async (id, data) => {
  const res = await fetch(`${API_BASE}/finance/goal/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteGoal = async (id) => {
  const res = await fetch(`${API_BASE}/finance/goal/${id}`, { method: "DELETE" });
  return res.json();
};

export const fetchStudy = async () => {
  const res = await fetch(`${API_BASE}/study`);
  return res.json();
};

export const addStudyTopic = async (data) => {
  const res = await fetch(`${API_BASE}/study`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateStudyTopic = async (id, data) => {
  const res = await fetch(`${API_BASE}/study/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteStudyTopic = async (id) => {
  const res = await fetch(`${API_BASE}/study/${id}`, { method: "DELETE" });
  return res.json();
};

export const fetchFitness = async () => {
  const res = await fetch(`${API_BASE}/fitness`);
  return res.json();
};

export const addFitnessLog = async (data) => {
  const res = await fetch(`${API_BASE}/fitness`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteFitnessLog = async (id) => {
  const res = await fetch(`${API_BASE}/fitness/${id}`, { method: "DELETE" });
  return res.json();
};

export const fetchHabits = async () => {
  const res = await fetch(`${API_BASE}/habits`);
  return res.json();
};

export const toggleHabit = async (id) => {
  const res = await fetch(`${API_BASE}/habits/${id}/toggle`, { method: "POST" });
  return res.json();
};

export const addHabit = async (data) => {
  const res = await fetch(`${API_BASE}/habits`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateDailyScore = async (data) => {
  const res = await fetch(`${API_BASE}/habits/score`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const fetchResources = async () => {
  const res = await fetch(`${API_BASE}/resources`);
  return res.json();
};

export const addResource = async (data) => {
  const res = await fetch(`${API_BASE}/resources`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateResource = async (id, data) => {
  const res = await fetch(`${API_BASE}/resources/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteResource = async (id) => {
  const res = await fetch(`${API_BASE}/resources/${id}`, { method: "DELETE" });
  return res.json();
};

export const toggleFavoriteResource = async (id) => {
  const res = await fetch(`${API_BASE}/resources/${id}/favorite`, { method: "POST" });
  return res.json();
};

// Outreach & Recruiter Mailers
export const fetchRecruiterContacts = async () => {
  const res = await fetch(`${API_BASE}/outreach/contacts`);
  return res.json();
};

export const addRecruiterContact = async (data) => {
  const res = await fetch(`${API_BASE}/outreach/contacts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const bulkAddRecruiterContacts = async (contacts) => {
  const res = await fetch(`${API_BASE}/outreach/contacts/bulk`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contacts }),
  });
  return res.json();
};

export const deleteRecruiterContact = async (id) => {
  const res = await fetch(`${API_BASE}/outreach/contacts/${id}`, { method: "DELETE" });
  return res.json();
};

export const fetchEmailLogs = async () => {
  const res = await fetch(`${API_BASE}/outreach/emails`);
  return res.json();
};

export const sendOutreachEmail = async ({ recipients, subject, body }) => {
  const res = await fetch(`${API_BASE}/outreach/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ recipients, subject, body }),
  });
  return res.json();
};

export const scheduleOutreachEmail = async ({ recipients, subject, body, scheduledFor }) => {
  const res = await fetch(`${API_BASE}/outreach/schedule`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ recipients, subject, body, scheduledFor }),
  });
  return res.json();
};

export const cancelScheduledEmail = async (id) => {
  const res = await fetch(`${API_BASE}/outreach/emails/${id}`, { method: "DELETE" });
  return res.json();
};

// Daily Tasks (Morning Planning & Day Tracker)
export const fetchDailyTasks = async (date = "") => {
  const query = date ? `?date=${encodeURIComponent(date)}` : "";
  const res = await fetch(`${API_BASE}/tasks${query}`);
  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
};

export const addDailyTask = async (data) => {
  const res = await fetch(`${API_BASE}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const bulkAddDailyTasks = async (tasks) => {
  const res = await fetch(`${API_BASE}/tasks/bulk`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tasks }),
  });
  return res.json();
};

export const updateDailyTask = async (id, data) => {
  const res = await fetch(`${API_BASE}/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteDailyTask = async (id) => {
  const res = await fetch(`${API_BASE}/tasks/${id}`, { method: "DELETE" });
  return res.json();
};

// Interview Experiences (Company-Wise Debriefs)
export const fetchInterviewExperiences = async () => {
  const res = await fetch(`${API_BASE}/interviews`);
  if (!res.ok) throw new Error("Failed to fetch interview experiences");
  return res.json();
};

export const addInterviewExperience = async (data) => {
  const res = await fetch(`${API_BASE}/interviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateInterviewExperience = async (id, data) => {
  const res = await fetch(`${API_BASE}/interviews/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteInterviewExperience = async (id) => {
  const res = await fetch(`${API_BASE}/interviews/${id}`, { method: "DELETE" });
  return res.json();
};



