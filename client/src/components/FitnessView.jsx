import React, { useState } from "react";
import {
  Dumbbell,
  Plus,
  Flame,
  Droplets,
  Scale,
  Trash2,
  Calendar,
  Zap,
} from "lucide-react";

export default function FitnessView({ logs, onAddLog, onDeleteLog }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [waterToday, setWaterToday] = useState(3.0);

  // Form State
  const [formData, setFormData] = useState({
    workoutType: "Push Day",
    durationMinutes: 60,
    caloriesBurned: 450,
    waterIntakeLiters: 3.0,
    currentWeightKg: 74.5,
    energyScore: 8,
    exerciseName: "",
    sets: 4,
    reps: 10,
    weightKg: 30,
    notes: "",
  });

  const workoutSplits = [
    "Push Day",
    "Pull Day",
    "Legs Day",
    "Cardio & Core",
    "Upper Body",
    "Lower Body",
    "Active Recovery",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const newLog = {
      workoutType: formData.workoutType,
      durationMinutes: Number(formData.durationMinutes) || 60,
      caloriesBurned: Number(formData.caloriesBurned) || 400,
      waterIntakeLiters: waterToday,
      currentWeightKg: Number(formData.currentWeightKg) || 74.5,
      energyScore: Number(formData.energyScore) || 8,
      notes: formData.notes,
      exercises: formData.exerciseName
        ? [
            {
              name: formData.exerciseName,
              sets: Number(formData.sets),
              reps: Number(formData.reps),
              weightKg: Number(formData.weightKg),
            },
          ]
        : [],
    };
    onAddLog(newLog);
    setFormData({
      workoutType: "Push Day",
      durationMinutes: 60,
      caloriesBurned: 450,
      waterIntakeLiters: 3.0,
      currentWeightKg: 74.5,
      energyScore: 8,
      exerciseName: "",
      sets: 4,
      reps: 10,
      weightKg: 30,
      notes: "",
    });
    setIsModalOpen(false);
  };

  const handleAddWater = (amount) => {
    setWaterToday((prev) => +(prev + amount).toFixed(2));
  };

  return (
    <div style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            Fitness & Health Tracker
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Track workout splits, exercises and sets, daily hydration, calories, and body weight.
          </p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn-primary">
          <Plus size={16} /> Log Workout
        </button>
      </div>

      {/* Health Vitals Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem" }}>
        {/* Hydration Widget */}
        <div className="glass-card" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#38bdf8", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.5rem" }}>
              <Droplets size={16} /> Hydration Level
            </div>
            <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff" }}>
              {waterToday} <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>/ 3.5 L</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
            <button onClick={() => handleAddWater(0.25)} className="btn-secondary" style={{ padding: "0.3rem 0.6rem", fontSize: "0.72rem" }}>
              +250ml
            </button>
            <button onClick={() => handleAddWater(0.5)} className="btn-secondary" style={{ padding: "0.3rem 0.6rem", fontSize: "0.72rem" }}>
              +500ml
            </button>
          </div>
        </div>

        {/* Calories Burned Today */}
        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#f59e0b", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            <Flame size={16} /> Calories Burned
          </div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff" }}>
            {logs[0]?.caloriesBurned || 520} <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>kcal</span>
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-dim)", marginTop: "0.5rem" }}>
            Latest Session ({logs[0]?.workoutType || "Push"})
          </div>
        </div>

        {/* Bodyweight */}
        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#a855f7", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            <Scale size={16} /> Body Weight
          </div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff" }}>
            {logs[0]?.currentWeightKg || 74.5} <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>kg</span>
          </div>
          <div style={{ fontSize: "0.75rem", color: "#34d399", fontWeight: 600, marginTop: "0.5rem" }}>
            Optimal athletic range
          </div>
        </div>

        {/* Energy Rating */}
        <div className="glass-card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#10b981", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            <Zap size={16} /> Energy & Vitality
          </div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff" }}>
            {logs[0]?.energyScore || 9} <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>/ 10</span>
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-dim)", marginTop: "0.5rem" }}>
            Peak performance mode
          </div>
        </div>
      </div>

      {/* Workout Logs History */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
          <Dumbbell size={18} color="var(--accent-indigo)" />
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Workout Sessions & Strength Logs</h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {logs.map((log) => {
            const dateStr = new Date(log.date || Date.now()).toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
            });

            return (
              <div key={log._id} className="glass-card" style={{ padding: "1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.35rem" }}>
                      <span className="badge badge-indigo">{log.workoutType}</span>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                        {dateStr}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
                      <span>Duration: {log.durationMinutes} mins</span>
                      <span>•</span>
                      <span>Burned: {log.caloriesBurned} kcal</span>
                      <span>•</span>
                      <span>Energy: {log.energyScore}/10</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteLog(log._id)}
                    style={{ background: "transparent", border: "none", color: "var(--text-dim)", cursor: "pointer", padding: "0.4rem" }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Exercises list */}
                {log.exercises && log.exercises.length > 0 && (
                  <div style={{ background: "rgba(255, 255, 255, 0.02)", borderRadius: "10px", padding: "0.75rem 1rem", border: "1px solid var(--border-subtle)" }}>
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-dim)", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                      Logged Exercises
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.75rem" }}>
                      {log.exercises.map((ex, i) => (
                        <div key={i} style={{ fontSize: "0.85rem", color: "#e2e8f0" }}>
                          <span style={{ fontWeight: 600 }}>{ex.name}</span>:{" "}
                          <span style={{ color: "#38bdf8" }}>{ex.sets} sets × {ex.reps} reps</span>{" "}
                          {ex.weightKg > 0 && <span style={{ color: "#34d399" }}>({ex.weightKg} kg)</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {log.notes && (
                  <p style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "#cbd5e1", fontStyle: "italic" }}>
                    "{log.notes}"
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Workout Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="glass-card" style={{ width: "100%", maxWidth: "520px", padding: "1.75rem", background: "#0f172a" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.25rem" }}>
              Record Workout & Exercise PR
            </h2>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Workout Split
                  </label>
                  <select
                    value={formData.workoutType}
                    onChange={(e) => setFormData({ ...formData, workoutType: e.target.value })}
                    className="form-input"
                  >
                    {workoutSplits.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    value={formData.durationMinutes}
                    onChange={(e) => setFormData({ ...formData, durationMinutes: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Calories Burned (kcal)
                  </label>
                  <input
                    type="number"
                    value={formData.caloriesBurned}
                    onChange={(e) => setFormData({ ...formData, caloriesBurned: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Body Weight (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.currentWeightKg}
                    onChange={(e) => setFormData({ ...formData, currentWeightKg: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Main Exercise logged */}
              <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "0.75rem" }}>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Key Exercise Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Barbell Squat or Incline Dumbbell Bench"
                  value={formData.exerciseName}
                  onChange={(e) => setFormData({ ...formData, exerciseName: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Sets
                  </label>
                  <input
                    type="number"
                    value={formData.sets}
                    onChange={(e) => setFormData({ ...formData, sets: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Reps
                  </label>
                  <input
                    type="number"
                    value={formData.reps}
                    onChange={(e) => setFormData({ ...formData, reps: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={formData.weightKg}
                    onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "0.35rem" }}>
                  Session Feedback & PR Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Energy high, form felt crisp on heavy sets..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1rem" }}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Workout
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
