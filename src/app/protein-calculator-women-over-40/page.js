"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Calculator, Mail, CheckCircle2, ArrowRight, Flame, ShieldCheck } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ToolAccessGate from "../components/ToolAccessGate";
import "../blueprint/blueprint.css";

const ACTIVITY_LEVELS = [
  { id: "sedentary", label: "Desk Job / Light Walking (1.3x)", factor: 1.3 },
  { id: "moderate", label: "3x Strength Workouts / Week (1.45x)", factor: 1.45 },
  { id: "active", label: "4x Workouts + Daily Steps (1.6x)", factor: 1.6 },
];

const GOALS = [
  { id: "fat_loss", label: "Steady Fat Loss & Muscle Retention", calMultiplier: 0.84, proteinPerKg: 1.9 },
  { id: "recomp", label: "Body Recomposition (Tone & Strength)", calMultiplier: 0.95, proteinPerKg: 2.0 },
  { id: "strength", label: "Lean Muscle & Peak Energy", calMultiplier: 1.07, proteinPerKg: 2.0 },
];

export default function ProteinCalculatorPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [unit, setUnit] = useState("kg"); // 'kg' | 'lbs'
  const [weight, setWeight] = useState("68");
  const [heightCm, setHeightCm] = useState("165");
  const [age, setAge] = useState("46");
  const [activityId, setActivityId] = useState("moderate");
  const [goalId, setGoalId] = useState("recomp");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleUnitChange = (nextUnit) => {
    if (nextUnit === unit) return;
    const numeric = parseFloat(weight);
    if (!Number.isNaN(numeric) && numeric > 0) {
      if (nextUnit === "lbs") {
        setWeight(String(Math.round(numeric * 2.20462)));
      } else {
        setWeight(String(Math.round(numeric / 2.20462)));
      }
    }
    setUnit(nextUnit);
  };

  const results = useMemo(() => {
    const rawWeight = Math.max(35, parseFloat(weight) || 68);
    const weightKg = unit === "lbs" ? rawWeight / 2.20462 : rawWeight;
    const cleanHeight = Math.max(130, Math.min(210, parseFloat(heightCm) || 165));
    const cleanAge = Math.max(18, Math.min(85, parseFloat(age) || 46));

    const activity = ACTIVITY_LEVELS.find((a) => a.id === activityId) || ACTIVITY_LEVELS[1];
    const goal = GOALS.find((g) => g.id === goalId) || GOALS[1];

    // Mifflin-St Jeor (female baseline tailored for 40+ muscle preservation)
    const bmr = 10 * weightKg + 6.25 * cleanHeight - 5 * cleanAge - 161;
    const maintenance = bmr * activity.factor;
    const calories = Math.round(maintenance * goal.calMultiplier);

    const proteinGrams = Math.round(Math.min(185, Math.max(95, weightKg * goal.proteinPerKg)));
    const fatsGrams = Math.round((calories * 0.28) / 9);
    const remainingCals = Math.max(200, calories - proteinGrams * 4 - fatsGrams * 9);
    const carbsGrams = Math.round(remainingCals / 4);

    return {
      calories,
      proteinGrams,
      fatsGrams,
      carbsGrams,
      goalLabel: goal.label,
      weightDisplay: `${rawWeight} ${unit}`,
    };
  }, [weight, unit, heightCm, age, activityId, goalId]);

  const handleSendEmail = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "protein_calculator",
          name,
          email,
          payload: results,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Unable to send email right now.");
      }
      setStatus({
        type: "success",
        text: "Done! Your personalized Over-40 Protein & Calorie Blueprint has been emailed straight to your inbox.",
      });
      setName("");
      setEmail("");
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message || "Could not send email. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Navbar isScrolled={isScrolled} />

      <div className="bp-page">
        <section className="bp-hero" style={{ paddingBottom: "3rem" }}>
          <div className="bp-container">
            <div style={{ maxWidth: "780px", margin: "0 auto", textAlign: "center" }}>
              <div className="bp-eyebrow">
                <Calculator size={14} />
                <span>FREE INTERACTIVE TOOL • WOMEN OVER 40</span>
              </div>
              <h1 className="bp-hero-title">
                Over-40 Protein &amp; Calorie Calculator
              </h1>
              <p className="bp-hero-sub" style={{ margin: "0 auto" }}>
                Stop guessing your food portions or starving on low-calorie crash diets. Calculate your exact daily protein, carb, fat, and calorie targets for strength, hormone support, and lean body recomposition.
              </p>
            </div>
          </div>
        </section>

        <section className="bp-section bp-section-soft" style={{ paddingTop: "3rem" }}>
          <div className="bp-container">
            <ToolAccessGate
              toolName="Over-40 Protein & Calorie Calculator"
              toolSlug="protein_calculator"
              onVerified={(u) => {
                if (!name && u?.name) setName(u.name);
                if (!email && u?.email) setEmail(u.email);
              }}
            >
            <div className="bp-grid-2" style={{ alignItems: "start" }}>
              {/* LEFT: INPUT CONTROLS */}
              <div className="wfz-tool-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                  <h2 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.45rem", fontWeight: 800, margin: 0 }}>
                    1. Your Body &amp; Goal Details
                  </h2>
                  <div className="wfz-toggle-group" role="group" aria-label="Weight unit toggle">
                    <button
                      type="button"
                      className={`wfz-toggle-btn ${unit === "kg" ? "active" : ""}`}
                      onClick={() => handleUnitChange("kg")}
                    >
                      kg
                    </button>
                    <button
                      type="button"
                      className={`wfz-toggle-btn ${unit === "lbs" ? "active" : ""}`}
                      onClick={() => handleUnitChange("lbs")}
                    >
                      lbs
                    </button>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
                  <div className="bp-grid-3">
                    <div>
                      <label style={{ display: "block", fontWeight: 700, fontSize: "0.85rem", marginBottom: "0.4rem" }}>
                        Weight ({unit})
                      </label>
                      <input
                        type="number"
                        className="bp-input"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        min={unit === "kg" ? 35 : 80}
                        max={unit === "kg" ? 200 : 440}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontWeight: 700, fontSize: "0.85rem", marginBottom: "0.4rem" }}>
                        Height (cm)
                      </label>
                      <input
                        type="number"
                        className="bp-input"
                        value={heightCm}
                        onChange={(e) => setHeightCm(e.target.value)}
                        min={130}
                        max={210}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontWeight: 700, fontSize: "0.85rem", marginBottom: "0.4rem" }}>
                        Age (Years)
                      </label>
                      <input
                        type="number"
                        className="bp-input"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        min={18}
                        max={85}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontWeight: 700, fontSize: "0.88rem", marginBottom: "0.5rem" }}>
                      Weekly Training &amp; Activity Level
                    </label>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                      {ACTIVITY_LEVELS.map((act) => (
                        <button
                          key={act.id}
                          type="button"
                          className={`wfz-option-btn ${activityId === act.id ? "selected" : ""}`}
                          onClick={() => setActivityId(act.id)}
                        >
                          <span>{act.label}</span>
                          {activityId === act.id && <CheckCircle2 size={18} color="#155eef" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontWeight: 700, fontSize: "0.88rem", marginBottom: "0.5rem" }}>
                      Primary 12-Week Goal
                    </label>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                      {GOALS.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          className={`wfz-option-btn ${goalId === g.id ? "selected" : ""}`}
                          onClick={() => setGoalId(g.id)}
                        >
                          <span>{g.label}</span>
                          {goalId === g.id && <CheckCircle2 size={18} color="#155eef" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: LIVE RESULTS + AUTO EMAIL FORM */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div className="wfz-tool-card" style={{ background: "#071a2b", color: "#ffffff", borderColor: "#071a2b" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "#ffc928", fontSize: "0.78rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>
                    <Flame size={15} /> Live Over-40 Macro Breakdown
                  </div>
                  <h2 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.5rem", fontWeight: 800, margin: "0 0 1.25rem" }}>
                    Your Recommended Daily Targets
                  </h2>

                  <div className="bp-grid-2" style={{ gap: "0.85rem", marginBottom: "1.25rem" }}>
                    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "16px", padding: "1.1rem" }}>
                      <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.7)", fontWeight: 700 }}>DAILY CALORIES</div>
                      <div style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "2.1rem", fontWeight: 900, color: "#ffc928" }}>
                        {results.calories} <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>kcal</span>
                      </div>
                    </div>
                    <div style={{ background: "rgba(21,94,239,0.28)", border: "1px solid rgba(56,189,248,0.35)", borderRadius: "16px", padding: "1.1rem" }}>
                      <div style={{ fontSize: "0.78rem", color: "#bfdbfe", fontWeight: 700 }}>PROTEIN PRIORITY</div>
                      <div style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "2.1rem", fontWeight: 900, color: "#ffffff" }}>
                        {results.proteinGrams}g <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>/ day</span>
                      </div>
                    </div>
                    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "16px", padding: "1.1rem" }}>
                      <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.7)", fontWeight: 700 }}>CARBOHYDRATES</div>
                      <div style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.65rem", fontWeight: 800 }}>
                        {results.carbsGrams}g
                      </div>
                    </div>
                    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "16px", padding: "1.1rem" }}>
                      <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.7)", fontWeight: 700 }}>HEALTHY FATS</div>
                      <div style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.65rem", fontWeight: 800 }}>
                        {results.fatsGrams}g
                      </div>
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: "0.9rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.55 }}>
                    <ShieldCheck size={15} style={{ verticalAlign: "middle", marginRight: "6px", color: "#ffc928" }} />
                    Calibrated for women over 40 to protect lean muscle tissue, support joints, and sustain energy without hunger.
                  </p>
                </div>

                {/* AUTOMATIC EMAIL DELIVERY FORM */}
                <div className="wfz-tool-card">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.5rem" }}>
                    <Mail size={20} color="#155eef" />
                    <h3 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.25rem", fontWeight: 800, margin: 0 }}>
                      Email My Custom Macro Blueprint Automatically
                    </h3>
                  </div>
                  <p style={{ fontSize: "0.92rem", color: "#cbd5e1", marginBottom: "1rem", lineHeight: 1.55 }}>
                    Get a copy of these exact numbers plus Coach James&apos;s Over-40 High-Protein Anchor Rules sent straight to your inbox.
                  </p>

                  {status.type === "success" ? (
                    <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "14px", padding: "1.15rem", color: "#166534", fontWeight: 600 }}>
                      <CheckCircle2 size={18} style={{ verticalAlign: "middle", marginRight: "6px" }} />
                      {status.text}
                    </div>
                  ) : (
                    <form onSubmit={handleSendEmail} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      <input
                        type="text"
                        className="bp-input"
                        placeholder="Your First Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                      <input
                        type="email"
                        className="bp-input"
                        placeholder="Enter Your Best Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      {status.type === "error" && (
                        <p style={{ margin: 0, color: "#dc2626", fontSize: "0.86rem", fontWeight: 600 }}>{status.text}</p>
                      )}
                      <button type="submit" disabled={sending} className="bp-cta-btn" style={{ width: "100%" }}>
                        {sending ? "Sending Email..." : "Send My Results to My Inbox →"}
                      </button>
                    </form>
                  )}

                  <div style={{ marginTop: "1.25rem", paddingTop: "1rem", borderTop: "1px solid rgba(56, 189, 248, 0.2)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                    <Link href="/training-split-quiz" style={{ color: "#38bdf8", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none" }}>
                      Take the 60-Second Split Quiz →
                    </Link>
                    <Link href="/blueprint" style={{ color: "#38bdf8", fontWeight: 800, fontSize: "0.9rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      View 12-Week Blueprint <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            </ToolAccessGate>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
