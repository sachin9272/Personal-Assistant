import React, { useState } from "react";
import {
  Wallet,
  Plus,
  TrendingUp,
  TrendingDown,
  Target,
  Trash2,
  Calendar,
  PiggyBank,
  CheckCircle,
} from "lucide-react";

export default function FinanceView({
  finance,
  onAddTransaction,
  onDeleteTransaction,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
}) {
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [depositAmount, setDepositAmount] = useState("");

  const transactions = finance?.transactions || [];
  const goals = finance?.goals || [];

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount || 0), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount || 0), 0);

  const netSavings = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? Math.round((netSavings / totalIncome) * 100) : 0;

  // New Transaction Form State
  const [txForm, setTxForm] = useState({
    type: "expense",
    title: "",
    amount: "",
    category: "Food",
    notes: "",
  });

  // New Goal Form State
  const [goalForm, setGoalForm] = useState({
    title: "",
    targetAmount: "",
    currentAmount: "",
    category: "Savings",
    deadline: "",
  });

  const categories = [
    "Salary",
    "Freelance",
    "Investment",
    "Food",
    "Rent & Bills",
    "Tech & Gear",
    "Education",
    "Fitness",
    "Entertainment",
    "Other",
  ];

  const handleTxSubmit = (e) => {
    e.preventDefault();
    if (!txForm.title.trim() || !txForm.amount) return;
    onAddTransaction({
      ...txForm,
      amount: Number(txForm.amount),
    });
    setTxForm({ type: "expense", title: "", amount: "", category: "Food", notes: "" });
    setIsTxModalOpen(false);
  };

  const handleGoalSubmit = (e) => {
    e.preventDefault();
    if (!goalForm.title.trim() || !goalForm.targetAmount) return;
    onAddGoal({
      ...goalForm,
      targetAmount: Number(goalForm.targetAmount),
      currentAmount: Number(goalForm.currentAmount) || 0,
    });
    setGoalForm({ title: "", targetAmount: "", currentAmount: "", category: "Savings", deadline: "" });
    setIsGoalModalOpen(false);
  };

  const handleDepositToGoal = (e) => {
    e.preventDefault();
    if (!selectedGoal || !depositAmount) return;
    const newAmount = Number(selectedGoal.currentAmount || 0) + Number(depositAmount);
    onUpdateGoal(selectedGoal._id, { currentAmount: newAmount });
    setSelectedGoal(null);
    setDepositAmount("");
  };

  return (
    <div style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            Finances & Budget Management
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Track income and expenses, monitor monthly savings rate, and progress towards financial goals.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button onClick={() => setIsGoalModalOpen(true)} className="btn-secondary">
            <Target size={16} /> New Goal
          </button>
          <button onClick={() => setIsTxModalOpen(true)} className="btn-primary">
            <Plus size={16} /> Log Transaction
          </button>
        </div>
      </div>

      {/* Financial Health Matrix */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#34d399", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            <TrendingUp size={16} /> Total Inflow
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#fff" }}>
            ₹{totalIncome.toLocaleString()}
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#fb7185", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            <TrendingDown size={16} /> Total Outflow
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#fff" }}>
            ₹{totalExpense.toLocaleString()}
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#818cf8", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            <Wallet size={16} /> Net Capital Balance
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#fff" }}>
            ₹{netSavings.toLocaleString()}
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#fbbf24", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            <PiggyBank size={16} /> Savings Rate
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#34d399" }}>
            {savingsRate}%
          </div>
        </div>
      </div>

      {/* Wealth Goals Section */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
          <Target size={18} color="var(--accent-indigo)" />
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Wealth & Savings Goals</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.25rem" }}>
          {goals.map((goal) => {
            const current = Number(goal.currentAmount || 0);
            const target = Number(goal.targetAmount || 1);
            const percent = Math.min(100, Math.round((current / target) * 100));

            return (
              <div key={goal._id} className="glass-card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 700 }}>{goal.title}</h3>
                    <span className="badge badge-indigo">{goal.category}</span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", margin: "1rem 0 0.5rem" }}>
                    <span style={{ fontSize: "1.4rem", fontWeight: 800, color: "#fff" }}>
                      ₹{current.toLocaleString()}
                    </span>
                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                      Target: ₹{target.toLocaleString()}
                    </span>
                  </div>

                  <div className="progress-bar-bg" style={{ height: "10px" }}>
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${percent}%`,
                        background: percent >= 100 ? "#10b981" : "linear-gradient(90deg, #6366f1, #06b6d4)",
                      }}
                    />
                  </div>
                  <div style={{ textAlign: "right", fontSize: "0.75rem", color: "#38bdf8", fontWeight: 700, marginTop: "0.35rem" }}>
                    {percent}% Completed
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
                  <button
                    onClick={() => setSelectedGoal(goal)}
                    className="btn-secondary"
                    style={{ padding: "0.4rem 0.75rem", fontSize: "0.75rem" }}
                  >
                    + Add Funds
                  </button>
                  <button
                    onClick={() => onDeleteGoal(goal._id)}
                    style={{ background: "transparent", border: "none", color: "var(--text-dim)", cursor: "pointer", padding: "0.4rem" }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Transactions Ledger */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
          <Wallet size={18} color="#06b6d4" />
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Recent Ledger Transactions</h2>
        </div>

        <div className="glass-card" style={{ padding: "0.5rem", overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.88rem" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-subtle)", color: "var(--text-muted)", fontSize: "0.75rem", textTransform: "uppercase" }}>
                <th style={{ padding: "0.85rem 1rem" }}>Date</th>
                <th style={{ padding: "0.85rem 1rem" }}>Description</th>
                <th style={{ padding: "0.85rem 1rem" }}>Category</th>
                <th style={{ padding: "0.85rem 1rem" }}>Type</th>
                <th style={{ padding: "0.85rem 1rem", textAlign: "right" }}>Amount</th>
                <th style={{ padding: "0.85rem 1rem", textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => {
                const isIncome = tx.type === "income";
                const dateStr = new Date(tx.date || Date.now()).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
                return (
                  <tr key={tx._id} style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.03)" }}>
                    <td style={{ padding: "0.85rem 1rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>
                      {dateStr}
                    </td>
                    <td style={{ padding: "0.85rem 1rem", fontWeight: 600, color: "#fff" }}>
                      {tx.title}
                      {tx.notes && <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 400 }}>{tx.notes}</div>}
                    </td>
                    <td style={{ padding: "0.85rem 1rem" }}>
                      <span className="badge badge-indigo">{tx.category}</span>
                    </td>
                    <td style={{ padding: "0.85rem 1rem" }}>
                      <span className={`badge ${isIncome ? "badge-easy" : "badge-hard"}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td style={{ padding: "0.85rem 1rem", textAlign: "right", fontWeight: 700, color: isIncome ? "#34d399" : "#fb7185" }}>
                      {isIncome ? "+" : "-"}₹{Number(tx.amount).toLocaleString()}
                    </td>
                    <td style={{ padding: "0.85rem 1rem", textAlign: "center" }}>
                      <button
                        onClick={() => onDeleteTransaction(tx._id)}
                        style={{ background: "transparent", border: "none", color: "var(--text-dim)", cursor: "pointer" }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Transaction Modal */}
      {isTxModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "480px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>
              Record Transaction
            </h2>
            <form onSubmit={handleTxSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Type
                  </label>
                  <select
                    value={txForm.type}
                    onChange={(e) => setTxForm({ ...txForm, type: e.target.value })}
                    className="form-input"
                  >
                    <option value="expense">Expense (-)</option>
                    <option value="income">Income (+)</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Category
                  </label>
                  <select
                    value={txForm.category}
                    onChange={(e) => setTxForm({ ...txForm, category: e.target.value })}
                    className="form-input"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Description *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AWS Cloud Bill, Grocery, or Bonus"
                  value={txForm.title}
                  onChange={(e) => setTxForm({ ...txForm, title: e.target.value })}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Amount (₹) *
                </label>
                <input
                  type="number"
                  required
                  placeholder="2500"
                  value={txForm.amount}
                  onChange={(e) => setTxForm({ ...txForm, amount: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1rem" }}>
                <button type="button" onClick={() => setIsTxModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Goal Modal */}
      {isGoalModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "480px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>
              New Wealth / Savings Target
            </h2>
            <form onSubmit={handleGoalSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Goal Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Emergency Fund (6 Months)"
                  value={goalForm.title}
                  onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Target Amount (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="300000"
                    value={goalForm.targetAmount}
                    onChange={(e) => setGoalForm({ ...goalForm, targetAmount: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Already Saved (₹)
                  </label>
                  <input
                    type="number"
                    placeholder="50000"
                    value={goalForm.currentAmount}
                    onChange={(e) => setGoalForm({ ...goalForm, currentAmount: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1rem" }}>
                <button type="button" onClick={() => setIsGoalModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Target
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Deposit to Goal Modal */}
      {selectedGoal && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "420px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
              Add Funds to Goal
            </h2>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
              {selectedGoal.title} (Currently ₹{Number(selectedGoal.currentAmount || 0).toLocaleString()})
            </p>
            <form onSubmit={handleDepositToGoal} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Contribution Amount (₹) *
                </label>
                <input
                  type="number"
                  required
                  placeholder="10000"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="form-input"
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1rem" }}>
                <button type="button" onClick={() => setSelectedGoal(null)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Confirm Deposit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
