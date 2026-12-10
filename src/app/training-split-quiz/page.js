"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  ClipboardCheck,
  CheckCircle2,
  Mail,
  ArrowRight,
  RotateCcw,
  Clock,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ToolAccessGate from "../components/ToolAccessGate";
import "../blueprint/blueprint.css";

const QUIZ_STORAGE_KEY = "wfz_split_quiz_state_v1";
const HOURS_24_MS = 24 * 60 * 60 * 1000;

const DEFAULT_FALLBACK_QUESTIONS = [
  {
    id: "schedule",
    question: "1. How many days per week can you realistically train (45–55 mins)?",
    options: [
      { value: "3days", label: "3 Days / Week (Mon / Wed / Fri style)", daysPreference: "3days" },
      { value: "4days", label: "4 Days / Week (Upper / Lower balance)", daysPreference: "4days" },
    ],
  },
  {
    id: "joints",
    question: "2. Which area needs the most joint-friendly care right now?",
    options: [
      { value: "knees", label: "Knees & Hips (Squat depth & stair comfort)", jointFocus: "knees" },
      { value: "back", label: "Lower Back & Core (Posture & hip-hinge safety)", jointFocus: "back" },
      { value: "shoulders", label: "Shoulders & Upper Back (Neck tension & mobility)", jointFocus: "shoulders" },
    ],
  },
  {
    id: "equipment",
    question: "3. Where will you do most of your workouts?",
    options: [
      { value: "gym", label: "Commercial Gym (Barbells, Cables & Machines)", environment: "gym" },
      { value: "home", label: "At Home (Dumbbells & Bench Alternative)", environment: "home" },
    ],
  },
  {
    id: "experience",
    question: "4. What best describes your current strength experience?",
    options: [
      { value: "beginner", label: "Returning or Brand New to Lifting Weights", daysPreference: "3days" },
      { value: "intermediate", label: "Already Training — Stuck on a Plateau", daysPreference: "4days" },
    ],
  },
  {
    id: "goal",
    question: "5. What is your #1 priority over the next 12 weeks?",
    options: [
      { value: "tone_fat", label: "Drop Midsection Fat & Tone Arms/Glutes", jointFocus: "knees" },
      { value: "strength_longevity", label: "Build Pain-Free Strength & All-Day Energy", jointFocus: "back" },
    ],
  },
];

function getClientIsoWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function getNowMs() {
  return Date.now();
}

function formatRemainingTime(ms) {
  const safeMs = Math.max(0, ms);
  const hrs = Math.floor(safeMs / (60 * 60 * 1000));
  const mins = Math.floor((safeMs % (60 * 60 * 1000)) / (60 * 1000));
  return `${hrs}h ${mins}m`;
}

export default function TrainingSplitQuizPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [questions, setQuestions] = useState(DEFAULT_FALLBACK_QUESTIONS);
  const [quizMeta, setQuizMeta] = useState({
    weekKey: getClientIsoWeekKey(),
    rotation: 0,
    source: "loading",
  });
  const [loadingQuiz, setLoadingQuiz] = useState(true);

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [savedRecord, setSavedRecord] = useState(null);
  const [cooldownRemainingMs, setCooldownRemainingMs] = useState(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const loadQuizQuestions = useCallback(async (rotationIndex) => {
    setLoadingQuiz(true);
    try {
      const res = await fetch(`/api/quiz?rotation=${rotationIndex}`, { cache: "no-store" });
      if (!res.ok) throw new Error("Quiz load error");
      const data = await res.json();
      if (Array.isArray(data?.questions) && data.questions.length > 0) {
        setQuestions(data.questions);
        setQuizMeta({
          weekKey: data.weekKey || getClientIsoWeekKey(),
          rotation: typeof data.rotation === "number" ? data.rotation : rotationIndex,
          source: data.source || "groq_ai",
        });
      }
    } catch {
      setQuizMeta((prev) => ({ ...prev, rotation: rotationIndex, source: "curated_rotation" }));
    } finally {
      setLoadingQuiz(false);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let cancelled = false;

    async function initQuiz() {
      let targetRotation = 0;
      let restoredRecord = null;
      let restoredRemaining = 0;

      try {
        const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const currentWeek = getClientIsoWeekKey();
          const elapsed = getNowMs() - (parsed?.completedAt || 0);

          if (parsed?.completedAt && elapsed < HOURS_24_MS && parsed?.weekKey === currentWeek) {
            restoredRecord = parsed;
            restoredRemaining = HOURS_24_MS - elapsed;
            targetRotation = parsed.rotation || 0;
          } else if (parsed?.completedAt) {
            targetRotation = ((parsed.rotation || 0) + 1) % 8;
          }
        }
      } catch {
        // Ignore localStorage read error
      }

      await loadQuizQuestions(targetRotation);

      if (!cancelled && restoredRecord) {
        setSavedRecord(restoredRecord);
        setCooldownRemainingMs(restoredRemaining);
        setShowResults(true);
      }
    }

    initQuiz();

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
    };
  }, [loadQuizQuestions]);

  // Keep 24h countdown fresh every minute when locked
  useEffect(() => {
    if (!savedRecord?.completedAt) return;
    const timer = setInterval(() => {
      const remaining = HOURS_24_MS - (Date.now() - savedRecord.completedAt);
      if (remaining <= 0) {
        setCooldownRemainingMs(0);
        clearInterval(timer);
      } else {
        setCooldownRemainingMs(remaining);
      }
    }, 60000);
    return () => clearInterval(timer);
  }, [savedRecord]);

  const computeRecommendation = useCallback((answerMap, questionList) => {
    let votes3 = 0;
    let votes4 = 0;
    let joint = "knees";
    let env = "gym";

    const answersSummary = [];

    for (const q of questionList) {
      const picked = q.options.find((o) => o.value === answerMap[q.id]);
      if (!picked) continue;
      answersSummary.push(`${q.question.replace(/^\d+\.\s*/, "")}: ${picked.label}`);

      if (picked.daysPreference === "3days" || picked.value?.includes("3")) votes3++;
      if (picked.daysPreference === "4days" || picked.value?.includes("4")) votes4++;
      if (picked.jointFocus) joint = picked.jointFocus;
      if (picked.environment) env = picked.environment;
    }

    const isFourDays = votes4 > votes3;
    const isHome = env === "home";

    const recommendedSplit = isFourDays
      ? "4-Day Upper / Lower + Joint Mobility Split"
      : "3-Day Full-Body Joint-Friendly Strength Split";

    const weeklyDays = isFourDays ? "4 Days / Week (45–50 mins)" : "3 Days / Week (45–55 mins)";

    let jointFocus = "Hip, knee & thoracic mobility flows";
    if (joint === "back") jointFocus = "Spine-safe hip-hinge & core bracing + glute strength";
    if (joint === "shoulders") jointFocus = "Scapular control, shoulder health & posture sculpting";

    const envNote = isHome
      ? "Dumbbell & Bench Home Alternative track"
      : "Full Gym-Floor track with WFZ Visual Workout Cards";

    return {
      recommendedSplit,
      weeklyDays,
      focusSummary: `${jointFocus} • ${envNote}`,
      answersSummary,
    };
  }, []);

  const activeRecommendation = useMemo(() => {
    if (savedRecord?.recommendation && Object.keys(answers).length === 0) {
      return savedRecord.recommendation;
    }
    return computeRecommendation(answers, questions);
  }, [savedRecord, answers, questions, computeRecommendation]);

  const currentQ = questions[step] || questions[0];

  const handleSelectOption = (value) => {
    const updated = { ...answers, [currentQ.id]: value };
    setAnswers(updated);

    if (step < questions.length - 1) {
      setStep((s) => s + 1);
    } else {
      const rec = computeRecommendation(updated, questions);
      const record = {
        completedAt: getNowMs(),
        weekKey: quizMeta.weekKey,
        rotation: quizMeta.rotation,
        recommendation: rec,
      };
      try {
        window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Ignore storage errors
      }
      setSavedRecord(record);
      setCooldownRemainingMs(HOURS_24_MS);
      setShowResults(true);
    }
  };

  const handleSendQuizEmail = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "training_split_quiz",
          name,
          email,
          payload: {
            ...activeRecommendation,
            quizEdition: `${quizMeta.weekKey} (Set #${quizMeta.rotation + 1})`,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Unable to send email right now.");
      }
      setStatus({
        type: "success",
        text: "Your personalized 12-Week Training Split has been emailed straight to your inbox!",
      });
      setName("");
      setEmail("");
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message || "Something went wrong. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  const handleUnlockFreshSet = async () => {
    const nextRotation = (quizMeta.rotation + 1) % 8;
    setSavedRecord(null);
    setCooldownRemainingMs(0);
    setAnswers({});
    setStep(0);
    setShowResults(false);
    setStatus({ type: "", text: "" });
    await loadQuizQuestions(nextRotation);
  };

  return (
    <>
      <Navbar isScrolled={isScrolled} />

      <div className="bp-page">
        <section className="bp-hero" style={{ paddingBottom: "3rem" }}>
          <div className="bp-container">
            <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
              <div className="bp-eyebrow">
                <ClipboardCheck size={14} />
                <span>
                  WEEK {quizMeta.weekKey} • SET #{quizMeta.rotation + 1} • AUTO-ROTATES WEEKLY &amp; EVERY 24H
                </span>
              </div>
              <h1 className="bp-hero-title">
                Find Your Ideal Over-40 Training Split
              </h1>
              <p className="bp-hero-sub" style={{ margin: "0 auto" }}>
                Our AI refreshes these questions automatically every week—and generates a brand-new set whenever you return after 24 hours—so your assessment always stays personalized.
              </p>
            </div>
          </div>
        </section>

        <section className="bp-section bp-section-soft" style={{ paddingTop: "3rem" }}>
          <div className="bp-container" style={{ maxWidth: "760px" }}>
            <ToolAccessGate
              toolName="60-Second Training Split Quiz"
              toolSlug="training_split_quiz"
              onVerified={(u) => {
                if (!name && u?.name) setName(u.name);
                if (!email && u?.email) setEmail(u.email);
              }}
            >
            {loadingQuiz ? (
              <div className="wfz-tool-card" style={{ textAlign: "center", padding: "3.5rem 2rem" }}>
                <ClipboardCheck size={28} color="#155eef" style={{ marginBottom: "0.75rem" }} />
                <h2 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.35rem", fontWeight: 800, marginBottom: "0.4rem" }}>
                  Preparing Your Fresh Weekly Quiz Questions...
                </h2>
                <p style={{ margin: 0, color: "#64748b", fontSize: "0.94rem" }}>
                  Checking Week {quizMeta.weekKey} • Variation #{quizMeta.rotation + 1}
                </p>
              </div>
            ) : !showResults ? (
              <div className="wfz-tool-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.82rem", fontWeight: 800, color: "#155eef", textTransform: "uppercase" }}>
                    Question {step + 1} of {questions.length}
                  </span>
                  <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#475569", background: "#f1f5f9", padding: "0.25rem 0.65rem", borderRadius: "50px" }}>
                    {quizMeta.source === "groq_ai" || quizMeta.source === "ai_cached"
                      ? `AI Edition • ${quizMeta.weekKey}`
                      : `Weekly Edition • ${quizMeta.weekKey}`}
                  </span>
                </div>

                <div style={{ height: "8px", background: "rgba(56, 189, 248, 0.16)", borderRadius: "50px", overflow: "hidden", marginBottom: "1.75rem" }}>
                  <div
                    style={{
                      width: `${((step + 1) / questions.length) * 100}%`,
                      height: "100%",
                      background: "linear-gradient(90deg, #0284c7, #38bdf8)",
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>

                <h2 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.45rem", fontWeight: 800, color: "#ffffff", marginBottom: "1.25rem" }}>
                  {currentQ.question}
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {currentQ.options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`wfz-option-btn ${answers[currentQ.id] === opt.value ? "selected" : ""}`}
                      onClick={() => handleSelectOption(opt.value)}
                    >
                      <span>{opt.label}</span>
                      <ArrowRight size={17} color="#38bdf8" />
                    </button>
                  ))}
                </div>

                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    style={{
                      marginTop: "1.25rem",
                      background: "transparent",
                      border: "none",
                      color: "#94a3b8",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    &larr; Back to previous question
                  </button>
                )}
              </div>
            ) : (
              <div className="wfz-tool-card">
                {cooldownRemainingMs > 0 && (
                  <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "12px", padding: "0.85rem 1.1rem", marginBottom: "1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap", fontSize: "0.86rem", color: "#92400e", fontWeight: 600 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                      <Clock size={16} />
                      Quiz completed! Your next automatic set of changed AI questions unlocks in <strong>{formatRemainingTime(cooldownRemainingMs)}</strong> (after 24h).
                    </span>
                  </div>
                )}

                <div style={{ background: "linear-gradient(135deg, #071324 0%, #0b2447 100%)", border: "1px solid rgba(56, 189, 248, 0.32)", color: "#ffffff", borderRadius: "18px", padding: "1.75rem", marginBottom: "1.75rem" }}>
                  <div style={{ color: "#38bdf8", fontSize: "0.78rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.45rem" }}>
                    Your Recommended 12-Week Match ({quizMeta.weekKey})
                  </div>
                  <h2 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.65rem", fontWeight: 900, margin: "0 0 0.5rem" }}>
                    {activeRecommendation.recommendedSplit}
                  </h2>
                  <p style={{ margin: "0 0 0.45rem", color: "#bfdbfe", fontWeight: 700 }}>
                    Schedule: {activeRecommendation.weeklyDays}
                  </p>
                  <p style={{ margin: 0, color: "rgba(255,255,255,0.85)", fontSize: "0.95rem", lineHeight: 1.55 }}>
                    Focus: {activeRecommendation.focusSummary}
                  </p>
                </div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
                    <Mail size={19} color="#38bdf8" />
                    <h3 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.25rem", fontWeight: 800, margin: 0 }}>
                      Receive Your Full Split Breakdown via Automatic Email
                    </h3>
                  </div>
                  <p style={{ fontSize: "0.92rem", color: "#cbd5e1", margin: "0 0 1rem" }}>
                    Enter your name and email to get your custom weekly split summary sent straight to your inbox right now.
                  </p>

                  {status.type === "success" ? (
                    <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "14px", padding: "1.15rem", color: "#166534", fontWeight: 600 }}>
                      <CheckCircle2 size={18} style={{ verticalAlign: "middle", marginRight: "6px" }} />
                      {status.text}
                    </div>
                  ) : (
                    <form onSubmit={handleSendQuizEmail} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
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
                        placeholder="Your Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      {status.type === "error" && (
                        <p style={{ margin: 0, color: "#dc2626", fontSize: "0.86rem", fontWeight: 600 }}>{status.text}</p>
                      )}
                      <button type="submit" disabled={sending} className="bp-cta-btn" style={{ width: "100%" }}>
                        {sending ? "Sending Email..." : "Email My Training Split →"}
                      </button>
                    </form>
                  )}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", paddingTop: "1rem", borderTop: "1px solid #e2e8f0" }}>
                  <button
                    type="button"
                    onClick={handleUnlockFreshSet}
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "transparent", border: "none", color: "#93c5fd", fontWeight: 700, cursor: "pointer" }}
                  >
                    <RotateCcw size={15} /> Try Next Fresh Question Set
                  </button>
                  <Link href="/blueprint" className="bp-cta-btn bp-cta-btn-navy" style={{ padding: "0.75rem 1.4rem", fontSize: "0.9rem" }}>
                    Explore the 12-Week Blueprint →
                  </Link>
                </div>
              </div>
            )}
            </ToolAccessGate>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
