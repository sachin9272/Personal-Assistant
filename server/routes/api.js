import express from "express";
import {
  getDsaStore,
  createDsaProblem,
  updateDsaProblem,
  deleteDsaProblem,
  getJobsStore,
  createJob,
  updateJob,
  deleteJob,
  getFinanceStore,
  createTransaction,
  deleteTransaction,
  createGoal,
  updateGoal,
  deleteGoal,
  getStudyStore,
  createStudyTopic,
  updateStudyTopic,
  deleteStudyTopic,
  getFitnessStore,
  createFitnessLog,
  deleteFitnessLog,
  getHabitStore,
  toggleHabitToday,
  createHabit,
  updateDailyScore,
  getExecutiveSummary,
  getResourceStore,
  createResource,
  updateResource,
  deleteResource,
  toggleFavoriteResource,
  getRecruiterStore,
  createRecruiter,
  bulkCreateRecruiters,
  deleteRecruiter,
  getScheduledEmailStore,
  createScheduledEmailRecord,
  deleteScheduledEmailRecord,
  getDailyTasksStore,
  createDailyTask,
  updateDailyTask,
  deleteDailyTask,
  createDailyTasksBulk,
  getInterviewExperiencesStore,
  createInterviewExperience,
  updateInterviewExperience,
  deleteInterviewExperience,
} from "../utils/store.js";
import { getDbStatus } from "../config/db.js";
import { scrapeDailyJobs } from "../services/jobScraper.js";
import { sendLiveEmail } from "../services/emailService.js";

const router = express.Router();

// Health & Status
router.get("/status", (req, res) => {
  res.json({
    status: "ok",
    mongoConnected: getDbStatus(),
    timestamp: new Date().toISOString(),
  });
});

// Summary dashboard
router.get("/summary", async (req, res) => {
  try {
    const summary = await getExecutiveSummary();
    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DSA Routes
router.get("/dsa", async (req, res) => {
  const problems = await getDsaStore();
  res.json(problems);
});

router.post("/dsa", async (req, res) => {
  try {
    const problem = await createDsaProblem(req.body);
    res.status(201).json(problem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/dsa/:id", async (req, res) => {
  const updated = await updateDsaProblem(req.params.id, req.body);
  res.json(updated);
});

router.delete("/dsa/:id", async (req, res) => {
  await deleteDsaProblem(req.params.id);
  res.json({ success: true });
});

// Jobs Routes
router.get("/jobs", async (req, res) => {
  const jobs = await getJobsStore();
  res.json(jobs);
});

// Daily Scraped Job Radar Feed
router.get("/jobs/feed", async (req, res) => {
  try {
    const { query = "", role = "All", location = "All" } = req.query;
    const feed = await scrapeDailyJobs({ query, roleFilter: role, locationFilter: location });
    res.json(feed);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// One-click import scraped job to user pipeline
router.post("/jobs/import", async (req, res) => {
  try {
    const { company, role, location, salaryRange, jobUrl, tags, notes, stage = "Wishlist" } = req.body;
    const imported = await createJob({
      company,
      role,
      location: location || "Remote / Hybrid",
      salaryRange: salaryRange || "",
      jobUrl: jobUrl || "",
      stage: stage,
      notes: notes || `Discovered via Daily Job Radar. Tech: ${(tags || []).join(", ")}`,
      referral: "Online Sourcing / Direct Radar",
    });
    res.status(201).json(imported);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/jobs", async (req, res) => {
  try {
    const job = await createJob(req.body);
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/jobs/:id", async (req, res) => {
  const updated = await updateJob(req.params.id, req.body);
  res.json(updated);
});

router.delete("/jobs/:id", async (req, res) => {
  await deleteJob(req.params.id);
  res.json({ success: true });
});

// Finance Routes
router.get("/finance", async (req, res) => {
  const finance = await getFinanceStore();
  res.json(finance);
});

router.post("/finance/transaction", async (req, res) => {
  try {
    const tx = await createTransaction(req.body);
    res.status(201).json(tx);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/finance/transaction/:id", async (req, res) => {
  await deleteTransaction(req.params.id);
  res.json({ success: true });
});

router.post("/finance/goal", async (req, res) => {
  try {
    const goal = await createGoal(req.body);
    res.status(201).json(goal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/finance/goal/:id", async (req, res) => {
  const updated = await updateGoal(req.params.id, req.body);
  res.json(updated);
});

router.delete("/finance/goal/:id", async (req, res) => {
  await deleteGoal(req.params.id);
  res.json({ success: true });
});

// Study Routes
router.get("/study", async (req, res) => {
  const topics = await getStudyStore();
  res.json(topics);
});

router.post("/study", async (req, res) => {
  try {
    const topic = await createStudyTopic(req.body);
    res.status(201).json(topic);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/study/:id", async (req, res) => {
  const updated = await updateStudyTopic(req.params.id, req.body);
  res.json(updated);
});

router.delete("/study/:id", async (req, res) => {
  await deleteStudyTopic(req.params.id);
  res.json({ success: true });
});

// Fitness Routes
router.get("/fitness", async (req, res) => {
  const logs = await getFitnessStore();
  res.json(logs);
});

router.post("/fitness", async (req, res) => {
  try {
    const log = await createFitnessLog(req.body);
    res.status(201).json(log);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/fitness/:id", async (req, res) => {
  await deleteFitnessLog(req.params.id);
  res.json({ success: true });
});

// Habits Routes
router.get("/habits", async (req, res) => {
  const habitsData = await getHabitStore();
  res.json(habitsData);
});

router.post("/habits", async (req, res) => {
  try {
    const habit = await createHabit(req.body);
    res.status(201).json(habit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/habits/:id/toggle", async (req, res) => {
  const habit = await toggleHabitToday(req.params.id);
  res.json(habit);
});

router.post("/habits/score", async (req, res) => {
  const updated = await updateDailyScore(req.body);
  res.json(updated);
});

// Resource / Knowledge Vault Routes
router.get("/resources", async (req, res) => {
  const resources = await getResourceStore();
  res.json(resources);
});

router.post("/resources", async (req, res) => {
  try {
    const resource = await createResource(req.body);
    res.status(201).json(resource);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/resources/:id", async (req, res) => {
  const updated = await updateResource(req.params.id, req.body);
  res.json(updated);
});

router.delete("/resources/:id", async (req, res) => {
  await deleteResource(req.params.id);
  res.json({ success: true });
});

router.post("/resources/:id/favorite", async (req, res) => {
  const updated = await toggleFavoriteResource(req.params.id);
  res.json(updated);
});

// --- Recruiter Contacts & Email Outreach Routes ---
router.get("/outreach/contacts", async (req, res) => {
  const contacts = await getRecruiterStore();
  res.json(contacts);
});

router.post("/outreach/contacts", async (req, res) => {
  try {
    const contact = await createRecruiter(req.body);
    res.status(201).json(contact);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/outreach/contacts/bulk", async (req, res) => {
  try {
    const { contacts } = req.body;
    const created = await bulkCreateRecruiters(contacts || []);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/outreach/contacts/:id", async (req, res) => {
  await deleteRecruiter(req.params.id);
  res.json({ success: true });
});

router.get("/outreach/emails", async (req, res) => {
  const emails = await getScheduledEmailStore();
  res.json(emails);
});

// Immediate Send (single or batch)
router.post("/outreach/send", async (req, res) => {
  try {
    const { recipients, subject, body } = req.body;
    // recipients is array of { email, name, company }
    const results = [];

    for (const rec of recipients || []) {
      const personalizedSubject = (subject || "")
        .replace(/{{name}}/g, rec.name || "Hiring Manager")
        .replace(/{{company}}/g, rec.company || "Your Team");

      const personalizedBody = (body || "")
        .replace(/{{name}}/g, rec.name || "Hiring Manager")
        .replace(/{{company}}/g, rec.company || "Your Team");

      await sendLiveEmail({
        to: rec.email,
        subject: personalizedSubject,
        body: personalizedBody,
      });

      const log = await createScheduledEmailRecord({
        recipientEmail: rec.email,
        recipientName: rec.name,
        company: rec.company,
        subject: personalizedSubject,
        body: personalizedBody,
        status: "sent",
        scheduledFor: new Date(),
        sentAt: new Date(),
      });
      results.push(log);
    }

    res.json({ success: true, count: results.length, logs: results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Schedule Email (single or batch)
router.post("/outreach/schedule", async (req, res) => {
  try {
    const { recipients, subject, body, scheduledFor } = req.body;
    const targetDate = scheduledFor ? new Date(scheduledFor) : new Date(Date.now() + 3600000);
    const scheduled = [];

    for (const rec of recipients || []) {
      const personalizedSubject = (subject || "")
        .replace(/{{name}}/g, rec.name || "Hiring Manager")
        .replace(/{{company}}/g, rec.company || "Your Team");

      const personalizedBody = (body || "")
        .replace(/{{name}}/g, rec.name || "Hiring Manager")
        .replace(/{{company}}/g, rec.company || "Your Team");

      const item = await createScheduledEmailRecord({
        recipientEmail: rec.email,
        recipientName: rec.name,
        company: rec.company,
        subject: personalizedSubject,
        body: personalizedBody,
        status: "scheduled",
        scheduledFor: targetDate,
      });
      scheduled.push(item);
    }

    res.json({ success: true, count: scheduled.length, scheduled });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/outreach/emails/:id", async (req, res) => {
  await deleteScheduledEmailRecord(req.params.id);
  res.json({ success: true });
});

// ==========================================
// DAILY TASKS (Morning Planning & Day Tracker)
// ==========================================
router.get("/tasks", async (req, res) => {
  try {
    const { date } = req.query;
    const tasks = await getDailyTasksStore(date);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/tasks", async (req, res) => {
  try {
    const task = await createDailyTask(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/tasks/bulk", async (req, res) => {
  try {
    const { tasks } = req.body;
    if (!Array.isArray(tasks)) {
      return res.status(400).json({ error: "Tasks must be an array" });
    }
    const created = await createDailyTasksBulk(tasks);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/tasks/:id", async (req, res) => {
  try {
    const updated = await updateDailyTask(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/tasks/:id", async (req, res) => {
  try {
    await deleteDailyTask(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// INTERVIEW EXPERIENCES (Company-Wise Debriefs)
// ==========================================
router.get("/interviews", async (req, res) => {
  try {
    const experiences = await getInterviewExperiencesStore();
    res.json(experiences);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/interviews", async (req, res) => {
  try {
    const experience = await createInterviewExperience(req.body);
    res.status(201).json(experience);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/interviews/:id", async (req, res) => {
  try {
    const updated = await updateInterviewExperience(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/interviews/:id", async (req, res) => {
  try {
    await deleteInterviewExperience(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
