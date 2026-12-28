import { initialData } from "../data/initialData.js";
import { getDbStatus } from "../config/db.js";
import DsaProblem from "../models/DsaProblem.js";
import JobApplication from "../models/JobApplication.js";
import { Transaction, FinancialGoal } from "../models/Finance.js";
import { StudyTopic } from "../models/Study.js";
import FitnessLog from "../models/Fitness.js";
import { Habit, DailyScore } from "../models/Habit.js";
import Resource from "../models/Resource.js";
import { RecruiterContact, ScheduledEmail } from "../models/Outreach.js";
import { sendLiveEmail } from "../services/emailService.js";
import DailyTask from "../models/DailyTask.js";
import InterviewExperience from "../models/InterviewExperience.js";

// In-memory fallback database
const memoryDb = JSON.parse(JSON.stringify(initialData));
if (!memoryDb.resources) memoryDb.resources = [];
if (!memoryDb.recruiters) memoryDb.recruiters = [];
if (!memoryDb.scheduledEmails) memoryDb.scheduledEmails = [];
if (!memoryDb.dailyTasks) memoryDb.dailyTasks = initialData.dailyTasks || [];
if (!memoryDb.interviewExperiences) memoryDb.interviewExperiences = initialData.interviewExperiences || [];

export const getDsaStore = async () => {
  if (getDbStatus()) {
    try {
      const count = await DsaProblem.countDocuments();
      if (count === 0 && memoryDb.dsa.length > 0) {
        await DsaProblem.insertMany(memoryDb.dsa.map(({ _id, ...rest }) => rest));
      }
      return await DsaProblem.find().sort({ createdAt: -1 });
    } catch {
      return memoryDb.dsa;
    }
  }
  return memoryDb.dsa;
};

export const createDsaProblem = async (data) => {
  if (getDbStatus()) {
    try {
      return await DsaProblem.create(data);
    } catch {
      // fallback
    }
  }
  const item = { _id: `dsa-${Date.now()}`, ...data, createdAt: new Date().toISOString() };
  memoryDb.dsa.unshift(item);
  return item;
};

export const deleteDsaProblem = async (id) => {
  if (getDbStatus()) {
    try {
      await DsaProblem.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.dsa = memoryDb.dsa.filter((p) => p._id !== id);
  return true;
};

export const updateDsaProblem = async (id, data) => {
  if (getDbStatus()) {
    try {
      return await DsaProblem.findByIdAndUpdate(id, data, { new: true });
    } catch {
      // fallback
    }
  }
  const idx = memoryDb.dsa.findIndex((p) => p._id === id);
  if (idx !== -1) {
    memoryDb.dsa[idx] = { ...memoryDb.dsa[idx], ...data };
    return memoryDb.dsa[idx];
  }
  return null;
};

// Jobs
export const getJobsStore = async () => {
  if (getDbStatus()) {
    try {
      const count = await JobApplication.countDocuments();
      if (count === 0 && memoryDb.jobs.length > 0) {
        await JobApplication.insertMany(memoryDb.jobs.map(({ _id, ...rest }) => rest));
      }
      return await JobApplication.find().sort({ createdAt: -1 });
    } catch {
      return memoryDb.jobs;
    }
  }
  return memoryDb.jobs;
};

export const createJob = async (data) => {
  if (getDbStatus()) {
    try {
      return await JobApplication.create(data);
    } catch {
      // fallback
    }
  }
  const item = { _id: `job-${Date.now()}`, ...data, createdAt: new Date().toISOString() };
  memoryDb.jobs.unshift(item);
  return item;
};

export const updateJob = async (id, data) => {
  if (getDbStatus()) {
    try {
      return await JobApplication.findByIdAndUpdate(id, data, { new: true });
    } catch {
      // fallback
    }
  }
  const idx = memoryDb.jobs.findIndex((j) => j._id === id);
  if (idx !== -1) {
    memoryDb.jobs[idx] = { ...memoryDb.jobs[idx], ...data };
    return memoryDb.jobs[idx];
  }
  return null;
};

export const deleteJob = async (id) => {
  if (getDbStatus()) {
    try {
      await JobApplication.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.jobs = memoryDb.jobs.filter((j) => j._id !== id);
  return true;
};

// Finance
export const getFinanceStore = async () => {
  if (getDbStatus()) {
    try {
      const [txs, goals] = await Promise.all([
        Transaction.find().sort({ date: -1 }),
        FinancialGoal.find().sort({ createdAt: -1 }),
      ]);
      return { transactions: txs, goals };
    } catch {
      return memoryDb.finance;
    }
  }
  return memoryDb.finance;
};

export const createTransaction = async (data) => {
  if (getDbStatus()) {
    try {
      return await Transaction.create(data);
    } catch {
      // fallback
    }
  }
  const item = { _id: `tx-${Date.now()}`, ...data, date: data.date || new Date().toISOString() };
  memoryDb.finance.transactions.unshift(item);
  return item;
};

export const deleteTransaction = async (id) => {
  if (getDbStatus()) {
    try {
      await Transaction.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.finance.transactions = memoryDb.finance.transactions.filter((t) => t._id !== id);
  return true;
};

export const createGoal = async (data) => {
  if (getDbStatus()) {
    try {
      return await FinancialGoal.create(data);
    } catch {
      // fallback
    }
  }
  const item = { _id: `goal-${Date.now()}`, ...data, currentAmount: Number(data.currentAmount) || 0 };
  memoryDb.finance.goals.unshift(item);
  return item;
};

export const updateGoal = async (id, data) => {
  if (getDbStatus()) {
    try {
      return await FinancialGoal.findByIdAndUpdate(id, data, { new: true });
    } catch {
      // fallback
    }
  }
  const idx = memoryDb.finance.goals.findIndex((g) => g._id === id);
  if (idx !== -1) {
    memoryDb.finance.goals[idx] = { ...memoryDb.finance.goals[idx], ...data };
    return memoryDb.finance.goals[idx];
  }
  return null;
};

export const deleteGoal = async (id) => {
  if (getDbStatus()) {
    try {
      await FinancialGoal.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.finance.goals = memoryDb.finance.goals.filter((g) => g._id !== id);
  return true;
};

// Study
export const getStudyStore = async () => {
  if (getDbStatus()) {
    try {
      return await StudyTopic.find().sort({ createdAt: -1 });
    } catch {
      return memoryDb.study;
    }
  }
  return memoryDb.study;
};

export const createStudyTopic = async (data) => {
  if (getDbStatus()) {
    try {
      return await StudyTopic.create(data);
    } catch {
      // fallback
    }
  }
  const item = { _id: `study-${Date.now()}`, ...data, completedHours: Number(data.completedHours) || 0 };
  memoryDb.study.unshift(item);
  return item;
};

export const updateStudyTopic = async (id, data) => {
  if (getDbStatus()) {
    try {
      return await StudyTopic.findByIdAndUpdate(id, data, { new: true });
    } catch {
      // fallback
    }
  }
  const idx = memoryDb.study.findIndex((s) => s._id === id);
  if (idx !== -1) {
    memoryDb.study[idx] = { ...memoryDb.study[idx], ...data };
    return memoryDb.study[idx];
  }
  return null;
};

export const deleteStudyTopic = async (id) => {
  if (getDbStatus()) {
    try {
      await StudyTopic.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.study = memoryDb.study.filter((s) => s._id !== id);
  return true;
};

// Fitness
export const getFitnessStore = async () => {
  if (getDbStatus()) {
    try {
      return await FitnessLog.find().sort({ date: -1 });
    } catch {
      return memoryDb.fitness;
    }
  }
  return memoryDb.fitness;
};

export const createFitnessLog = async (data) => {
  if (getDbStatus()) {
    try {
      return await FitnessLog.create(data);
    } catch {
      // fallback
    }
  }
  const item = { _id: `fit-${Date.now()}`, ...data, date: data.date || new Date().toISOString() };
  memoryDb.fitness.unshift(item);
  return item;
};

export const deleteFitnessLog = async (id) => {
  if (getDbStatus()) {
    try {
      await FitnessLog.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.fitness = memoryDb.fitness.filter((f) => f._id !== id);
  return true;
};

// Habits & Performance Score
export const getHabitStore = async () => {
  if (getDbStatus()) {
    try {
      const habits = await Habit.find();
      const today = new Date().toISOString().split("T")[0];
      const dailyScore = await DailyScore.findOne({ date: today });
      return { habits, dailyScore: dailyScore || memoryDb.dailyScore };
    } catch {
      return { habits: memoryDb.habits, dailyScore: memoryDb.dailyScore };
    }
  }
  return { habits: memoryDb.habits, dailyScore: memoryDb.dailyScore };
};

export const toggleHabitToday = async (id) => {
  const today = new Date().toISOString().split("T")[0];
  const habit = memoryDb.habits.find((h) => h._id === id);
  if (habit) {
    const hasToday = habit.completedDates.includes(today);
    if (hasToday) {
      habit.completedDates = habit.completedDates.filter((d) => d !== today);
      habit.streak = Math.max(0, habit.streak - 1);
    } else {
      habit.completedDates.push(today);
      habit.streak += 1;
      if (habit.streak > habit.bestStreak) habit.bestStreak = habit.streak;
    }
    return habit;
  }
  return null;
};

export const createHabit = async (data) => {
  const item = { _id: `h-${Date.now()}`, streak: 0, bestStreak: 0, completedDates: [], ...data };
  memoryDb.habits.push(item);
  return item;
};

export const updateDailyScore = async (data) => {
  memoryDb.dailyScore = { ...memoryDb.dailyScore, ...data };
  return memoryDb.dailyScore;
};

// Resources / Knowledge Vault
export const getResourceStore = async () => {
  if (getDbStatus()) {
    try {
      const count = await Resource.countDocuments();
      if (count === 0 && memoryDb.resources && memoryDb.resources.length > 0) {
        await Resource.insertMany(memoryDb.resources.map(({ _id, ...rest }) => rest));
      }
      return await Resource.find().sort({ createdAt: -1 });
    } catch {
      return memoryDb.resources || [];
    }
  }
  return memoryDb.resources || [];
};

export const createResource = async (data) => {
  if (getDbStatus()) {
    try {
      return await Resource.create(data);
    } catch {
      // fallback
    }
  }
  const item = {
    _id: `res-${Date.now()}`,
    status: "To Read",
    isFavorite: false,
    savedAt: new Date().toISOString(),
    ...data,
  };
  if (!memoryDb.resources) memoryDb.resources = [];
  memoryDb.resources.unshift(item);
  return item;
};

export const updateResource = async (id, data) => {
  if (getDbStatus()) {
    try {
      return await Resource.findByIdAndUpdate(id, data, { new: true });
    } catch {
      // fallback
    }
  }
  const idx = memoryDb.resources.findIndex((r) => r._id === id);
  if (idx !== -1) {
    memoryDb.resources[idx] = { ...memoryDb.resources[idx], ...data };
    return memoryDb.resources[idx];
  }
  return null;
};

export const deleteResource = async (id) => {
  if (getDbStatus()) {
    try {
      await Resource.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.resources = memoryDb.resources.filter((r) => r._id !== id);
  return true;
};

export const toggleFavoriteResource = async (id) => {
  if (getDbStatus()) {
    try {
      const doc = await Resource.findById(id);
      if (doc) {
        doc.isFavorite = !doc.isFavorite;
        await doc.save();
        return doc;
      }
    } catch {
      // fallback
    }
  }
  const idx = memoryDb.resources.findIndex((r) => r._id === id);
  if (idx !== -1) {
    memoryDb.resources[idx].isFavorite = !memoryDb.resources[idx].isFavorite;
    return memoryDb.resources[idx];
  }
  return null;
};

// Global summary for Executive Dashboard
export const getExecutiveSummary = async () => {
  const dsa = await getDsaStore();
  const jobs = await getJobsStore();
  const finance = await getFinanceStore();
  const study = await getStudyStore();
  const fitness = await getFitnessStore();
  const habitsData = await getHabitStore();
  const resources = await getResourceStore();

  const totalIncome = finance.transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount || 0), 0);
  const totalExpense = finance.transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount || 0), 0);
  const netSavings = totalIncome - totalExpense;

  const solvedDsa = dsa.filter((d) => d.status === "Solved").length;
  const activeJobs = jobs.filter((j) => !["Rejected", "Offer"].includes(j.stage)).length;
  const totalStudyHours = study.reduce((acc, s) => acc + Number(s.completedHours || 0), 0);
  const targetStudyHours = study.reduce((acc, s) => acc + Number(s.targetHours || 0), 0);

  const today = new Date().toISOString().split("T")[0];
  const completedHabitsToday = habitsData.habits.filter((h) => h.completedDates.includes(today)).length;
  const habitCompletionRate = habitsData.habits.length > 0 ? Math.round((completedHabitsToday / habitsData.habits.length) * 100) : 0;

  return {
    dsaSummary: {
      total: dsa.length,
      solved: solvedDsa,
      easy: dsa.filter((d) => d.difficulty === "Easy" && d.status === "Solved").length,
      medium: dsa.filter((d) => d.difficulty === "Medium" && d.status === "Solved").length,
      hard: dsa.filter((d) => d.difficulty === "Hard" && d.status === "Solved").length,
      needRevision: dsa.filter((d) => d.status === "Need Revision").length,
    },
    jobSummary: {
      total: jobs.length,
      active: activeJobs,
      offers: jobs.filter((j) => j.stage === "Offer").length,
      interviews: jobs.filter((j) => ["Technical Round", "Managerial/HR"].includes(j.stage)).length,
      assessments: jobs.filter((j) => j.stage === "Online Assessment").length,
    },
    financeSummary: {
      totalIncome,
      totalExpense,
      netSavings,
      savingsRate: totalIncome > 0 ? Math.round((netSavings / totalIncome) * 100) : 0,
      goalsCount: finance.goals.length,
      goalsProgress: finance.goals.reduce((acc, g) => acc + Number(g.currentAmount || 0), 0),
      goalsTarget: finance.goals.reduce((acc, g) => acc + Number(g.targetAmount || 0), 0),
    },
    studySummary: {
      totalTopics: study.length,
      totalHours: totalStudyHours,
      targetHours: targetStudyHours,
      progressRate: targetStudyHours > 0 ? Math.round((totalStudyHours / targetStudyHours) * 100) : 0,
    },
    fitnessSummary: {
      recentWorkouts: fitness.slice(0, 3),
      totalWorkouts: fitness.length,
      latestWeight: fitness[0]?.currentWeightKg || 74.5,
      waterToday: fitness[0]?.waterIntakeLiters || 3.0,
      caloriesToday: fitness[0]?.caloriesBurned || 500,
    },
    habitSummary: {
      totalHabits: habitsData.habits.length,
      completedToday: completedHabitsToday,
      completionRate: habitCompletionRate,
      dailyScore: habitsData.dailyScore.score,
      mood: habitsData.dailyScore.mood,
      wins: habitsData.dailyScore.wins,
      tomorrowGoals: habitsData.dailyScore.tomorrowGoals,
    },
    resourceSummary: {
      total: (memoryDb.resources || []).length,
      unread: (memoryDb.resources || []).filter((r) => r.status === "To Read").length,
      favorites: (memoryDb.resources || []).filter((r) => r.isFavorite).length,
      mastered: (memoryDb.resources || []).filter((r) => r.status === "Archived / Mastered").length,
    },
    dailyTasksSummary: {
      total: (memoryDb.dailyTasks || []).filter((t) => t.date === today).length,
      completed: (memoryDb.dailyTasks || []).filter((t) => t.date === today && t.completed).length,
    },
    interviewSummary: {
      total: (memoryDb.interviewExperiences || []).length,
      offers: (memoryDb.interviewExperiences || []).filter((e) => e.status === "Offer Received").length,
      inProgress: (memoryDb.interviewExperiences || []).filter((e) => e.status === "In Progress").length,
    },
  };
};

// Recruiter Contacts / LinkedIn Outreach
export const getRecruiterStore = async () => {
  if (getDbStatus()) {
    try {
      const count = await RecruiterContact.countDocuments();
      if (count === 0 && memoryDb.recruiters && memoryDb.recruiters.length > 0) {
        await RecruiterContact.insertMany(memoryDb.recruiters.map(({ _id, ...rest }) => rest));
      }
      return await RecruiterContact.find().sort({ createdAt: -1 });
    } catch {
      return memoryDb.recruiters || [];
    }
  }
  return memoryDb.recruiters || [];
};

export const createRecruiter = async (data) => {
  if (getDbStatus()) {
    try {
      return await RecruiterContact.create(data);
    } catch {
      // fallback
    }
  }
  const item = {
    _id: `rec-${Date.now()}`,
    status: "Uncontacted",
    createdAt: new Date().toISOString(),
    ...data,
  };
  if (!memoryDb.recruiters) memoryDb.recruiters = [];
  memoryDb.recruiters.unshift(item);
  return item;
};

export const bulkCreateRecruiters = async (contacts) => {
  const results = [];
  for (const c of contacts) {
    if (c.email && c.email.includes("@")) {
      const created = await createRecruiter(c);
      results.push(created);
    }
  }
  return results;
};

export const deleteRecruiter = async (id) => {
  if (getDbStatus()) {
    try {
      await RecruiterContact.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.recruiters = memoryDb.recruiters.filter((r) => r._id !== id);
  return true;
};

// Scheduled Emails Queue
export const getScheduledEmailStore = async () => {
  if (getDbStatus()) {
    try {
      return await ScheduledEmail.find().sort({ scheduledFor: 1 });
    } catch {
      return memoryDb.scheduledEmails || [];
    }
  }
  return memoryDb.scheduledEmails || [];
};

export const createScheduledEmailRecord = async (data) => {
  if (getDbStatus()) {
    try {
      return await ScheduledEmail.create(data);
    } catch {
      // fallback
    }
  }
  const item = {
    _id: `sch-${Date.now()}`,
    status: "scheduled",
    createdAt: new Date().toISOString(),
    ...data,
  };
  if (!memoryDb.scheduledEmails) memoryDb.scheduledEmails = [];
  memoryDb.scheduledEmails.push(item);
  return item;
};

export const deleteScheduledEmailRecord = async (id) => {
  if (getDbStatus()) {
    try {
      await ScheduledEmail.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.scheduledEmails = memoryDb.scheduledEmails.filter((s) => s._id !== id);
  return true;
};

// Daily Tasks (Morning Planning & Day-Long Execution)
export const getDailyTasksStore = async (filterDate) => {
  const targetDate = filterDate || new Date().toISOString().split("T")[0];
  if (getDbStatus()) {
    try {
      const count = await DailyTask.countDocuments();
      if (count === 0 && (memoryDb.dailyTasks || []).length > 0) {
        await DailyTask.insertMany(memoryDb.dailyTasks.map(({ _id, ...rest }) => rest));
      }
      const query = filterDate === "all" ? {} : { date: targetDate };
      return await DailyTask.find(query).sort({ order: 1, createdAt: 1 });
    } catch {
      // fallback
    }
  }
  if (filterDate === "all") {
    return memoryDb.dailyTasks || [];
  }
  return (memoryDb.dailyTasks || []).filter((t) => t.date === targetDate);
};

export const createDailyTask = async (data) => {
  const today = new Date().toISOString().split("T")[0];
  const payload = {
    date: today,
    priority: "medium",
    category: "Work",
    completed: false,
    order: Date.now(),
    ...data,
  };

  if (getDbStatus()) {
    try {
      return await DailyTask.create(payload);
    } catch {
      // fallback
    }
  }
  const item = { _id: `task-${Date.now()}`, ...payload, createdAt: new Date().toISOString() };
  if (!memoryDb.dailyTasks) memoryDb.dailyTasks = [];
  memoryDb.dailyTasks.push(item);
  return item;
};

export const updateDailyTask = async (id, data) => {
  const updates = { ...data };
  if (updates.completed === true && !updates.completedAt) {
    updates.completedAt = new Date();
  }
  if (getDbStatus()) {
    try {
      const updated = await DailyTask.findByIdAndUpdate(id, updates, { new: true });
      if (updated) return updated;
    } catch {
      // fallback
    }
  }
  const idx = (memoryDb.dailyTasks || []).findIndex((t) => t._id === id);
  if (idx !== -1) {
    memoryDb.dailyTasks[idx] = { ...memoryDb.dailyTasks[idx], ...updates };
    return memoryDb.dailyTasks[idx];
  }
  return null;
};

export const deleteDailyTask = async (id) => {
  if (getDbStatus()) {
    try {
      await DailyTask.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.dailyTasks = (memoryDb.dailyTasks || []).filter((t) => t._id !== id);
  return true;
};

export const createDailyTasksBulk = async (tasksArray) => {
  const today = new Date().toISOString().split("T")[0];
  const results = [];
  for (let i = 0; i < tasksArray.length; i++) {
    const t = tasksArray[i];
    if (!t.title || !t.title.trim()) continue;
    const task = await createDailyTask({
      title: t.title.trim(),
      priority: t.priority || "medium",
      category: t.category || "Work",
      timeEstimate: t.timeEstimate || "30m",
      notes: t.notes || "",
      date: t.date || today,
      order: i + 1,
    });
    results.push(task);
  }
  return results;
};

// Company-Wise Interview Experiences
export const getInterviewExperiencesStore = async () => {
  if (getDbStatus()) {
    try {
      const count = await InterviewExperience.countDocuments();
      if (count === 0 && (memoryDb.interviewExperiences || []).length > 0) {
        await InterviewExperience.insertMany(memoryDb.interviewExperiences.map(({ _id, ...rest }) => rest));
      }
      return await InterviewExperience.find().sort({ interviewDate: -1, createdAt: -1 });
    } catch {
      // fallback
    }
  }
  return memoryDb.interviewExperiences || [];
};

export const createInterviewExperience = async (data) => {
  if (getDbStatus()) {
    try {
      return await InterviewExperience.create(data);
    } catch {
      // fallback
    }
  }
  const item = { _id: `exp-${Date.now()}`, ...data, createdAt: new Date().toISOString() };
  if (!memoryDb.interviewExperiences) memoryDb.interviewExperiences = [];
  memoryDb.interviewExperiences.unshift(item);
  return item;
};

export const updateInterviewExperience = async (id, data) => {
  if (getDbStatus()) {
    try {
      const updated = await InterviewExperience.findByIdAndUpdate(id, data, { new: true });
      if (updated) return updated;
    } catch {
      // fallback
    }
  }
  const idx = (memoryDb.interviewExperiences || []).findIndex((e) => e._id === id);
  if (idx !== -1) {
    memoryDb.interviewExperiences[idx] = { ...memoryDb.interviewExperiences[idx], ...data };
    return memoryDb.interviewExperiences[idx];
  }
  return null;
};

export const deleteInterviewExperience = async (id) => {
  if (getDbStatus()) {
    try {
      await InterviewExperience.findByIdAndDelete(id);
      return true;
    } catch {
      // fallback
    }
  }
  memoryDb.interviewExperiences = (memoryDb.interviewExperiences || []).filter((e) => e._id !== id);
  return true;
};

// Background Email Dispatcher (Runs every 30 seconds)
export const dispatchPendingScheduledEmails = async () => {
  const now = new Date();
  try {
    if (getDbStatus()) {
      const pending = await ScheduledEmail.find({
        status: "scheduled",
        scheduledFor: { $lte: now },
      });

      for (const item of pending) {
        try {
          await sendLiveEmail({
            to: item.recipientEmail,
            subject: item.subject,
            body: item.body,
          });
          item.status = "sent";
          item.sentAt = new Date();
          await item.save();

          // update recruiter status
          await RecruiterContact.findOneAndUpdate(
            { email: item.recipientEmail },
            { status: "Sent", lastContactedAt: new Date() }
          );
        } catch (err) {
          item.status = "failed";
          item.error = err.message;
          await item.save();
        }
      }
    } else {
      // Memory fallback
      const pending = (memoryDb.scheduledEmails || []).filter(
        (s) => s.status === "scheduled" && new Date(s.scheduledFor) <= now
      );

      for (const item of pending) {
        try {
          await sendLiveEmail({
            to: item.recipientEmail,
            subject: item.subject,
            body: item.body,
          });
          item.status = "sent";
          item.sentAt = new Date().toISOString();

          const rec = (memoryDb.recruiters || []).find((r) => r.email === item.recipientEmail);
          if (rec) {
            rec.status = "Sent";
            rec.lastContactedAt = new Date().toISOString();
          }
        } catch (err) {
          item.status = "failed";
          item.error = err.message;
        }
      }
    }
  } catch (err) {
    console.error("Scheduled email dispatch loop error:", err.message);
  }
};

// Start background dispatcher interval
setInterval(dispatchPendingScheduledEmails, 30000);

