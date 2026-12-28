import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MobileNav from "./components/MobileNav";
import DashboardView from "./components/DashboardView";
import DsaView from "./components/DsaView";
import JobsView from "./components/JobsView";
import OutreachView from "./components/OutreachView";
import FinanceView from "./components/FinanceView";
import StudyView from "./components/StudyView";
import FitnessView from "./components/FitnessView";
import HabitsView from "./components/HabitsView";
import ResourcesView from "./components/ResourcesView";
import DailyTasksView from "./components/DailyTasksView";
import InterviewExperiencesView from "./components/InterviewExperiencesView";
import QuickLogModal from "./components/QuickLogModal";

import {
  fetchSummary,
  fetchDsa,
  addDsaProblem,
  updateDsaProblem,
  deleteDsaProblem,
  fetchJobs,
  addJob,
  updateJob,
  deleteJob,
  fetchFinance,
  addTransaction,
  deleteTransaction,
  addGoal,
  updateGoal,
  deleteGoal,
  fetchStudy,
  addStudyTopic,
  updateStudyTopic,
  deleteStudyTopic,
  fetchFitness,
  addFitnessLog,
  deleteFitnessLog,
  fetchHabits,
  toggleHabit,
  addHabit,
  updateDailyScore,
  fetchResources,
  addResource,
  updateResource,
  deleteResource,
  toggleFavoriteResource,
  fetchRecruiterContacts,
  addRecruiterContact,
  bulkAddRecruiterContacts,
  deleteRecruiterContact,
  fetchEmailLogs,
  sendOutreachEmail,
  scheduleOutreachEmail,
  cancelScheduledEmail,
  fetchDailyTasks,
  addDailyTask,
  bulkAddDailyTasks,
  updateDailyTask,
  deleteDailyTask,
  fetchInterviewExperiences,
  addInterviewExperience,
  updateInterviewExperience,
  deleteInterviewExperience,
} from "./services/api";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [summary, setSummary] = useState(null);
  const [dsaList, setDsaList] = useState([]);
  const [jobsList, setJobsList] = useState([]);
  const [financeData, setFinanceData] = useState({ transactions: [], goals: [] });
  const [studyList, setStudyList] = useState([]);
  const [fitnessList, setFitnessList] = useState([]);
  const [habitsData, setHabitsData] = useState({ habits: [], dailyScore: null });
  const [resourcesList, setResourcesList] = useState([]);
  const [contactsList, setContactsList] = useState([]);
  const [emailLogsList, setEmailLogsList] = useState([]);
  const [dailyTasksList, setDailyTasksList] = useState([]);
  const [interviewsList, setInterviewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Quick log modal state
  const [isQuickLogOpen, setIsQuickLogOpen] = useState(false);
  const [quickLogType, setQuickLogType] = useState("dsa");

  const refreshAll = async () => {
    try {
      const [sum, dsa, jobs, fin, std, fit, hab, res, recs, logs, tasks, exps] = await Promise.all([
        fetchSummary(),
        fetchDsa(),
        fetchJobs(),
        fetchFinance(),
        fetchStudy(),
        fetchFitness(),
        fetchHabits(),
        fetchResources(),
        fetchRecruiterContacts(),
        fetchEmailLogs(),
        fetchDailyTasks("all"),
        fetchInterviewExperiences(),
      ]);
      setSummary(sum);
      setDsaList(dsa);
      setJobsList(jobs);
      setFinanceData(fin);
      setStudyList(std);
      setFitnessList(fit);
      setHabitsData(hab);
      setResourcesList(res);
      setContactsList(recs);
      setEmailLogsList(logs);
      setDailyTasksList(tasks);
      setInterviewsList(exps);
    } catch (err) {
      console.error("Data refresh failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const handleOpenQuickLog = (type = "dsa") => {
    setQuickLogType(type);
    setIsQuickLogOpen(true);
  };

  // DSA Handlers
  const handleAddDsa = async (data) => {
    const item = await addDsaProblem(data);
    setDsaList([item, ...dsaList]);
    refreshAll();
  };
  const handleUpdateDsa = async (id, data) => {
    const updated = await updateDsaProblem(id, data);
    setDsaList(dsaList.map((p) => (p._id === id ? updated : p)));
    refreshAll();
  };
  const handleDeleteDsa = async (id) => {
    await deleteDsaProblem(id);
    setDsaList(dsaList.filter((p) => p._id !== id));
    refreshAll();
  };

  // Jobs Handlers
  const handleAddJob = async (data) => {
    const item = await addJob(data);
    setJobsList([item, ...jobsList]);
    refreshAll();
  };
  const handleUpdateJob = async (id, data) => {
    const updated = await updateJob(id, data);
    setJobsList(jobsList.map((j) => (j._id === id ? updated : j)));
    refreshAll();
  };
  const handleDeleteJob = async (id) => {
    await deleteJob(id);
    setJobsList(jobsList.filter((j) => j._id !== id));
    refreshAll();
  };

  // Finance Handlers
  const handleAddTx = async (data) => {
    const tx = await addTransaction(data);
    setFinanceData({
      ...financeData,
      transactions: [tx, ...financeData.transactions],
    });
    refreshAll();
  };
  const handleDeleteTx = async (id) => {
    await deleteTransaction(id);
    setFinanceData({
      ...financeData,
      transactions: financeData.transactions.filter((t) => t._id !== id),
    });
    refreshAll();
  };
  const handleAddGoal = async (data) => {
    const goal = await addGoal(data);
    setFinanceData({ ...financeData, goals: [goal, ...financeData.goals] });
    refreshAll();
  };
  const handleUpdateGoal = async (id, data) => {
    const updated = await updateGoal(id, data);
    setFinanceData({
      ...financeData,
      goals: financeData.goals.map((g) => (g._id === id ? updated : g)),
    });
    refreshAll();
  };
  const handleDeleteGoal = async (id) => {
    await deleteGoal(id);
    setFinanceData({
      ...financeData,
      goals: financeData.goals.filter((g) => g._id !== id),
    });
    refreshAll();
  };

  // Study Handlers
  const handleAddStudy = async (data) => {
    const topic = await addStudyTopic(data);
    setStudyList([topic, ...studyList]);
    refreshAll();
  };
  const handleUpdateStudy = async (id, data) => {
    const updated = await updateStudyTopic(id, data);
    setStudyList(studyList.map((s) => (s._id === id ? updated : s)));
    refreshAll();
  };
  const handleDeleteStudy = async (id) => {
    await deleteStudyTopic(id);
    setStudyList(studyList.filter((s) => s._id !== id));
    refreshAll();
  };

  // Fitness Handlers
  const handleAddFitness = async (data) => {
    const log = await addFitnessLog(data);
    setFitnessList([log, ...fitnessList]);
    refreshAll();
  };
  const handleDeleteFitness = async (id) => {
    await deleteFitnessLog(id);
    setFitnessList(fitnessList.filter((f) => f._id !== id));
    refreshAll();
  };

  // Habit Handlers
  const handleToggleHabit = async (id) => {
    const updated = await toggleHabit(id);
    setHabitsData({
      ...habitsData,
      habits: habitsData.habits.map((h) => (h._id === id ? updated : h)),
    });
    refreshAll();
  };
  const handleAddHabit = async (data) => {
    const habit = await addHabit(data);
    setHabitsData({
      ...habitsData,
      habits: [...habitsData.habits, habit],
    });
    refreshAll();
  };
  const handleUpdateScore = async (data) => {
    const score = await updateDailyScore(data);
    setHabitsData({ ...habitsData, dailyScore: score });
    refreshAll();
  };

  // Resource / Knowledge Vault Handlers
  const handleAddResource = async (data) => {
    const res = await addResource(data);
    setResourcesList([res, ...resourcesList]);
    refreshAll();
  };
  const handleUpdateResource = async (id, data) => {
    const updated = await updateResource(id, data);
    setResourcesList(resourcesList.map((r) => (r._id === id ? updated : r)));
    refreshAll();
  };
  const handleDeleteResource = async (id) => {
    await deleteResource(id);
    setResourcesList(resourcesList.filter((r) => r._id !== id));
    refreshAll();
  };
  const handleToggleFavorite = async (id) => {
    const updated = await toggleFavoriteResource(id);
    setResourcesList(resourcesList.map((r) => (r._id === id ? updated : r)));
    refreshAll();
  };

  // Outreach & Recruiter Handlers
  const handleAddContact = async (data) => {
    const contact = await addRecruiterContact(data);
    setContactsList([contact, ...contactsList]);
    refreshAll();
  };

  const handleBulkAddContacts = async (contacts) => {
    const created = await bulkAddRecruiterContacts(contacts);
    setContactsList([...created, ...contactsList]);
    refreshAll();
  };

  const handleDeleteContact = async (id) => {
    await deleteRecruiterContact(id);
    setContactsList(contactsList.filter((c) => c._id !== id));
    refreshAll();
  };

  const handleSendEmail = async ({ recipients, subject, body }) => {
    await sendOutreachEmail({ recipients, subject, body });
    refreshAll();
  };

  const handleScheduleEmail = async ({ recipients, subject, body, scheduledFor }) => {
    await scheduleOutreachEmail({ recipients, subject, body, scheduledFor });
    refreshAll();
  };

  const handleCancelScheduledEmail = async (id) => {
    await cancelScheduledEmail(id);
    setEmailLogsList(emailLogsList.filter((e) => e._id !== id));
    refreshAll();
  };

  // Daily Tasks Handlers
  const handleAddDailyTask = async (data) => {
    const item = await addDailyTask(data);
    setDailyTasksList([...dailyTasksList, item]);
    refreshAll();
  };
  const handleToggleDailyTask = async (id, completed) => {
    const updated = await updateDailyTask(id, { completed });
    setDailyTasksList(dailyTasksList.map((t) => (t._id === id ? updated : t)));
    refreshAll();
  };
  const handleDeleteDailyTask = async (id) => {
    await deleteDailyTask(id);
    setDailyTasksList(dailyTasksList.filter((t) => t._id !== id));
    refreshAll();
  };
  const handleBulkAddDailyTasks = async (tasks) => {
    const created = await bulkAddDailyTasks(tasks);
    setDailyTasksList([...dailyTasksList, ...(Array.isArray(created) ? created : [])]);
    refreshAll();
  };

  // Interview Experiences Handlers
  const handleAddInterview = async (data) => {
    const item = await addInterviewExperience(data);
    setInterviewsList([item, ...interviewsList]);
    refreshAll();
  };
  const handleUpdateInterview = async (id, data) => {
    const updated = await updateInterviewExperience(id, data);
    setInterviewsList(interviewsList.map((e) => (e._id === id ? updated : e)));
    refreshAll();
  };
  const handleDeleteInterview = async (id) => {
    await deleteInterviewExperience(id);
    setInterviewsList(interviewsList.filter((e) => e._id !== id));
    refreshAll();
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Header
          onQuickLog={() => handleOpenQuickLog("resources")}
          onOpenMenu={() => setIsMobileMenuOpen(true)}
          streak={habitsData.habits[0]?.streak || 18}
          performanceScore={habitsData.dailyScore?.score || 92}
        />

        <main style={{ flex: 1 }}>
          {activeTab === "dashboard" && (
            <DashboardView
              summary={summary}
              habits={habitsData.habits}
              dailyTasks={dailyTasksList}
              onToggleHabit={handleToggleHabit}
              onToggleTask={handleToggleDailyTask}
              onNavigate={setActiveTab}
              onQuickLog={handleOpenQuickLog}
            />
          )}

          {activeTab === "tasks" && (
            <DailyTasksView
              tasks={dailyTasksList}
              onAddTask={handleAddDailyTask}
              onToggleTask={handleToggleDailyTask}
              onDeleteTask={handleDeleteDailyTask}
              onBulkAddTasks={handleBulkAddDailyTasks}
            />
          )}

          {activeTab === "interviews" && (
            <InterviewExperiencesView
              experiences={interviewsList}
              onAddExperience={handleAddInterview}
              onUpdateExperience={handleUpdateInterview}
              onDeleteExperience={handleDeleteInterview}
              onAddDsa={handleAddDsa}
            />
          )}

          {activeTab === "dsa" && (
            <DsaView
              problems={dsaList}
              onAdd={handleAddDsa}
              onUpdate={handleUpdateDsa}
              onDelete={handleDeleteDsa}
            />
          )}

          {activeTab === "jobs" && (
            <JobsView
              jobs={jobsList}
              onAdd={handleAddJob}
              onUpdate={handleUpdateJob}
              onDelete={handleDeleteJob}
              onRefreshAll={refreshAll}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === "outreach" && (
            <OutreachView
              contacts={contactsList}
              emailLogs={emailLogsList}
              onAddContact={handleAddContact}
              onBulkAddContacts={handleBulkAddContacts}
              onDeleteContact={handleDeleteContact}
              onSendEmail={handleSendEmail}
              onScheduleEmail={handleScheduleEmail}
              onCancelScheduledEmail={handleCancelScheduledEmail}
            />
          )}

          {activeTab === "finance" && (
            <FinanceView
              finance={financeData}
              onAddTransaction={handleAddTx}
              onDeleteTransaction={handleDeleteTx}
              onAddGoal={handleAddGoal}
              onUpdateGoal={handleUpdateGoal}
              onDeleteGoal={handleDeleteGoal}
            />
          )}

          {activeTab === "study" && (
            <StudyView
              topics={studyList}
              onAddTopic={handleAddStudy}
              onUpdateTopic={handleUpdateStudy}
              onDeleteTopic={handleDeleteStudy}
            />
          )}

          {activeTab === "fitness" && (
            <FitnessView
              logs={fitnessList}
              onAddLog={handleAddFitness}
              onDeleteLog={handleDeleteFitness}
            />
          )}

          {activeTab === "habits" && (
            <HabitsView
              habits={habitsData.habits}
              dailyScore={habitsData.dailyScore}
              onToggleHabit={handleToggleHabit}
              onAddHabit={handleAddHabit}
              onUpdateScore={handleUpdateScore}
            />
          )}

          {activeTab === "resources" && (
            <ResourcesView
              resources={resourcesList}
              onAddResource={handleAddResource}
              onUpdateResource={handleUpdateResource}
              onDeleteResource={handleDeleteResource}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <MobileNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Speed Quick Log Modal */}
      <QuickLogModal
        isOpen={isQuickLogOpen}
        initialType={quickLogType}
        onClose={() => setIsQuickLogOpen(false)}
        onAddDsa={handleAddDsa}
        onAddTx={handleAddTx}
        onAddWorkout={handleAddFitness}
        onAddStudy={handleAddStudy}
        onAddJob={handleAddJob}
        onAddResource={handleAddResource}
      />
    </div>
  );
}
