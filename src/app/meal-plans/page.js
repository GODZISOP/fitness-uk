"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ClipboardCheck, CheckCircle2, X, ArrowRight, ShieldCheck, Send } from "lucide-react";

const mealTiers = [
  {
    title: "Amateur",
    subtitle: "Foundation & Habits",
    description:
      "Perfect for those just starting out. Learn the basics of macronutrients, portion control, and build sustainable eating habits without feeling overwhelmed.",
    features: [
      "Simple, easy-to-prep recipes",
      "Basic macronutrient breakdown",
      "Hydration & portion guides",
      "Flexible cheat meal rules",
    ],
    examplePlan: [
      { meal: "Breakfast", food: "Oatmeal with whey protein and berries" },
      { meal: "Lunch", food: "Grilled chicken breast, jasmine rice, and mixed vegetables" },
      { meal: "Snack", food: "Greek yogurt with a handful of almonds" },
      { meal: "Dinner", food: "Baked salmon, sweet potato, and asparagus" },
    ],
    color: "#22c55e",
    delay: 0.2,
  },
  {
    title: "Intermediate",
    subtitle: "Performance & Growth",
    description:
      "For intermediate lifters ready to take their nutrition seriously. Focused on nutrient timing, lean muscle growth, and optimizing recovery.",
    features: [
      "Custom calorie & macro targets",
      "Pre/post-workout nutrition",
      "Supplementation protocols",
      "Weekly check-in adjustments",
    ],
    examplePlan: [
      { meal: "Pre-Workout", food: "Cream of rice with whey isolate & honey" },
      { meal: "Post-Workout", food: "Lean turkey breast, white rice, zero-sugar sauce" },
      { meal: "Lunch", food: "Lean beef mince, wholewheat pasta, spinach" },
      { meal: "Dinner", food: "White fish, quinoa, and avocado salad" },
    ],
    color: "#FFC928",
    delay: 0.4,
    recommended: true,
  },
  {
    title: "Advanced",
    subtitle: "Elite Conditioning",
    description:
      "Strict, aggressive protocols for contest prep, photoshoots, or maximum fat loss. No excuses, just pure discipline and extreme results.",
    features: [
      "Aggressive carb-cycling",
      "Peak week water manipulation",
      "Precision micronutrient tracking",
      "Daily check-ins & adjustments",
    ],
    examplePlan: [
      { meal: "Meal 1", food: "Egg whites, spinach, and black coffee (Fasted Cardio)" },
      { meal: "Meal 2", food: "Chicken breast and 100g green beans (Low Carb Day)" },
      { meal: "Meal 3", food: "Tilapia, asparagus, and 1 tbsp macadamia oil" },
      { meal: "Meal 4", food: "Casein protein shake with water before bed" },
    ],
    color: "#ef4444",
    delay: 0.6,
  },
];

const COACHING_TIERS = [
  {
    id: "tier1",
    badge: "TIER 1",
    title: "Guided Meal & Online Support",
    subtitle: "Essential Accountability",
    features: [
      "Direct meal plan to cover you — reviewed every month",
      "1-on-1 online video call whilst at the gym",
      "24-hour direct support",
    ],
    highlight: false,
  },
  {
    id: "tier2",
    badge: "TIER 2",
    title: "Hybrid In-Person + Nutrition",
    subtitle: "3x Weekly Owner Coaching",
    features: [
      "Direct meal plan to cover you — reviewed every month",
      "1-on-1 online video call whilst at the gym",
      "24-hour direct support",
      "1-on-1 Gym training with the owner of World Fitness Zone (3 times a week @ any gym you choose)",
    ],
    highlight: false,
  },
  {
    id: "tier3",
    badge: "TIER 3 • MOST COMPREHENSIVE VIP",
    title: "Complete 13-Week Transformation",
    subtitle: "Full Eating Habit Reset & Unlimited Coaching",
    features: [
      "Direct meal plan to cover you — reviewed every month",
      "1-on-1 online video call whilst at the gym",
      "24-hour direct support",
      "1-on-1 Gym training with the owner of World Fitness Zone — Unlimited times a week @ any gym you choose",
      "Personalized training & personalized training cards specifically tailored to your goal",
      'FREE Official WFZ "IN USE" gym towel',
    ],
    highlight: true,
  },
];

const TIER_QUESTIONNAIRE = [
  {
    id: "habits",
    question: "1. How consistent are your daily eating habits right now?",
    options: [
      "I often skip meals, snack at night, or eat on the run",
      "I try eating healthy Monday–Thursday, then lose structure on weekends",
      "I cook fairly well, but portion sizes and protein timing hold me back",
    ],
  },
  {
    id: "past_attempts",
    question: "2. What usually stops you from reaching your body transformation goal?",
    options: [
      "Crash diets leave me exhausted and the weight bounces back",
      "No real accountability when cravings hit or life gets busy",
      "Unsure if my calories, meals, and workouts are actually working together",
    ],
  },
  {
    id: "gym_support",
    question: "3. How much hands-on coaching and gym accountability do you want?",
    options: [
      "Full in-person & online guidance so I never guess a set or meal",
      "Someone reviewing my nutrition AND checking my gym form every week",
      "Complete VIP structure with custom cards, unlimited support & 24h access",
    ],
  },
  {
    id: "timeline",
    question: "4. How committed are you to resetting your habits over the next 13 weeks?",
    options: [
      "Ready to completely reset my eating habits and transform for good",
      "I want visible results within 13 weeks without starving myself",
      "I want the fastest, safest path backed by 20+ years of experience",
    ],
  },
];

export default function MealPlansPage() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const openQuestionnaire = () => {
    setStep(0);
    setAnswers({});
    setShowResult(false);
    setStatus({ type: "", text: "" });
    setQuizOpen(true);
  };

  const handleSelectAnswer = (qId, optionText) => {
    const updated = { ...answers, [qId]: optionText };
    setAnswers(updated);
    if (step + 1 < TIER_QUESTIONNAIRE.length) {
      setStep(step + 1);
    } else {
      // Every answer path intentionally leads to Tier 3 (Complete VIP Reset)
      setShowResult(true);
    }
  };

  const handleSubmitTier3Enquiry = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });

    const answersSummary = TIER_QUESTIONNAIRE.map(
      (q) => `${q.question} -> ${answers[q.id] || "Ready for full reset"}`
    );

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "tier3_questionnaire",
          name,
          email,
          phone,
          payload: {
            recommendedTier: "Tier 3 — Complete 13-Week VIP Transformation",
            reason: "Your eating habits need to be completely reset in order to reach your goal.",
            answersSummary,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Could not send your Tier 3 breakdown.");
      }
      setStatus({
        type: "success",
        text: "Done! We emailed your full Tier 3 VIP breakdown and notified Coach James.",
      });
      setName("");
      setEmail("");
      setPhone("");
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message || "Unable to send email right now. Please WhatsApp +44 7776899913.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Navbar />

      <main
        className="meal-plans-page"
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--color-white)",
          color: "var(--color-charcoal)",
          paddingTop: "120px",
          paddingBottom: "80px",
          fontFamily: "var(--font-secondary)",
        }}
      >
        <div className="meal-plans-container" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          {/* Header Section */}
          <motion.div
            className="meal-plans-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ textAlign: "center", marginBottom: "4rem" }}
          >
            <span
              style={{
                color: "var(--color-action-yellow)",
                fontSize: "1rem",
                fontWeight: "600",
                letterSpacing: "2px",
                textTransform: "uppercase",
                display: "block",
                marginBottom: "1rem",
              }}
            >
              Fuel Your Transformation
            </span>
            <h1
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                fontFamily: "var(--font-primary)",
                fontWeight: "800",
                lineHeight: "1.1",
                marginBottom: "1.5rem",
                textTransform: "uppercase",
              }}
            >
              Nutrition <span style={{ WebkitTextStroke: "1px var(--color-charcoal)", color: "transparent" }}>Protocols</span>
            </h1>
            <p style={{ maxWidth: "620px", margin: "0 auto 2rem", color: "#475467", fontSize: "1.125rem", lineHeight: "1.6" }}>
              You can&apos;t out-train a bad diet. Choose the nutrition protocol that matches your current experience level and transformation goals.
            </p>

            <button
              type="button"
              onClick={openQuestionnaire}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.6rem",
                backgroundColor: "#071a2b",
                color: "#ffc928",
                border: "2px solid #ffc928",
                fontWeight: 800,
                padding: "0.95rem 1.85rem",
                borderRadius: "50px",
                fontSize: "1rem",
                cursor: "pointer",
                boxShadow: "0 12px 26px rgba(7, 26, 43, 0.16)",
              }}
            >
              <ClipboardCheck size={19} />
              <span>Find Your Recommended Tier — Take Quick Questionnaire &rarr;</span>
            </button>
          </motion.div>

          {/* Meal Protocol Cards */}
          <div className="tiers-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", marginBottom: "5rem" }}>
            {mealTiers.map((tier, index) => (
              <motion.div
                key={index}
                className="tier-card"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: tier.delay, ease: "easeOut" }}
                style={{
                  backgroundColor: "#ffffff",
                  border: `1px solid ${tier.recommended ? "var(--color-action-yellow)" : "#eaecf0"}`,
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
                  borderRadius: "16px",
                  padding: "2.5rem 2rem",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "4px", backgroundColor: tier.color }} />

                {tier.recommended && (
                  <div
                    style={{
                      position: "absolute",
                      top: "1rem",
                      right: "1rem",
                      backgroundColor: "var(--color-action-yellow)",
                      color: "#000",
                      fontSize: "0.75rem",
                      fontWeight: "700",
                      padding: "0.25rem 0.75rem",
                      borderRadius: "50px",
                      textTransform: "uppercase",
                    }}
                  >
                    Most Popular
                  </div>
                )}

                <h2 style={{ fontSize: "2rem", fontFamily: "var(--font-primary)", fontWeight: "800", marginBottom: "0.5rem", color: tier.color, textTransform: "uppercase" }}>
                  {tier.title}
                </h2>
                <h3 style={{ fontSize: "1.125rem", color: "var(--color-deep-navy)", fontWeight: "600", marginBottom: "1rem" }}>
                  {tier.subtitle}
                </h3>

                <p style={{ color: "#475467", fontSize: "0.95rem", lineHeight: "1.6", marginBottom: "2rem", flexGrow: 1 }}>
                  {tier.description}
                </p>

                <ul style={{ listStyle: "none", padding: 0, margin: 0, marginBottom: "2.5rem" }}>
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", marginBottom: "0.75rem", fontSize: "0.95rem", color: "#475467" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={tier.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }}>
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div style={{ backgroundColor: "#f9fafb", borderRadius: "12px", padding: "1.25rem", marginBottom: "2rem", border: "1px solid #eaecf0" }}>
                  <h4 style={{ fontSize: "0.85rem", textTransform: "uppercase", fontWeight: "700", color: "var(--color-charcoal)", marginBottom: "1rem", letterSpacing: "1px" }}>
                    Example Daily Plan
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {tier.examplePlan.map((plan, pIdx) => (
                      <li key={pIdx} style={{ marginBottom: "0.75rem", borderBottom: pIdx !== tier.examplePlan.length - 1 ? "1px solid #eaecf0" : "none", paddingBottom: pIdx !== tier.examplePlan.length - 1 ? "0.75rem" : "0" }}>
                        <div style={{ fontSize: "0.8rem", color: tier.color, fontWeight: "700", marginBottom: "0.25rem" }}>{plan.meal}</div>
                        <div style={{ fontSize: "0.9rem", color: "#475467", lineHeight: "1.4" }}>{plan.food}</div>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://wa.me/447776899913?text=Hi%20Coach%20James%2C%20I%20want%20Personalised%20Access%20to%20your%20Meal%20Plans%20and%20Coaching!"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block",
                    textAlign: "center",
                    backgroundColor: tier.recommended ? "var(--color-action-yellow)" : "#ffffff",
                    color: tier.recommended ? "#000" : "var(--color-charcoal)",
                    border: tier.recommended ? "none" : "1px solid #d0d5dd",
                    padding: "1rem",
                    borderRadius: "50px",
                    fontWeight: "600",
                    textDecoration: "none",
                    textTransform: "uppercase",
                    fontSize: "0.9rem",
                    transition: "all 0.3s ease",
                    boxShadow: tier.recommended ? "0 4px 6px -1px rgba(255, 201, 40, 0.3)" : "0 1px 2px rgba(0,0,0,0.05)",
                  }}
                >
                  GET PERSONALISED ACCESS
                </a>
              </motion.div>
            ))}
          </div>

          {/* 13-WEEK TRANSFORMATION COACHING TIERS */}
          <section style={{ marginBottom: "5rem" }}>
            <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <span style={{ color: "#155eef", fontSize: "0.85rem", fontWeight: 800, letterSpacing: "1.5px", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>
                13-Week Transformation &bull; 20+ Years Experience
              </span>
              <h2 style={{ fontFamily: "var(--font-primary)", fontSize: "clamp(1.9rem, 3.8vw, 2.8rem)", fontWeight: 800, color: "#071a2b", margin: "0 0 0.75rem", textTransform: "uppercase" }}>
                There Are 3 Coaching Tiers
              </h2>
              <p style={{ maxWidth: "660px", margin: "0 auto 1.5rem", color: "#475467", fontSize: "1rem", lineHeight: 1.6 }}>
                Not sure which tier fits your eating habits and schedule? Answer 4 quick questions to see what we recommend for you.
              </p>
              <button
                type="button"
                onClick={openQuestionnaire}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "#ffc928",
                  color: "#071a2b",
                  border: "none",
                  borderRadius: "999px",
                  padding: "0.8rem 1.5rem",
                  fontWeight: 800,
                  fontSize: "0.94rem",
                  cursor: "pointer",
                  boxShadow: "0 8px 20px rgba(255, 201, 40, 0.25)",
                }}
              >
                <ClipboardCheck size={17} />
                <span>Start Tier Recommendation Questionnaire &rarr;</span>
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.5rem" }}>
              {COACHING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  style={{
                    background: tier.highlight ? "linear-gradient(160deg, #071a2b 0%, #0d2b4e 100%)" : "#ffffff",
                    color: tier.highlight ? "#ffffff" : "#071a2b",
                    border: tier.highlight ? "2px solid #ffc928" : "1px solid #e2e8f0",
                    borderRadius: "18px",
                    padding: "2rem 1.65rem",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: tier.highlight ? "0 18px 40px rgba(7, 26, 43, 0.2)" : "0 8px 24px rgba(0,0,0,0.04)",
                  }}
                >
                  <span
                    style={{
                      alignSelf: "flex-start",
                      background: tier.highlight ? "#ffc928" : "#eaf2ff",
                      color: tier.highlight ? "#071a2b" : "#155eef",
                      fontSize: "0.74rem",
                      fontWeight: 900,
                      letterSpacing: "0.06em",
                      padding: "0.3rem 0.75rem",
                      borderRadius: "999px",
                      marginBottom: "0.85rem",
                    }}
                  >
                    {tier.badge}
                  </span>

                  <h3 style={{ fontFamily: "var(--font-primary)", fontSize: "1.4rem", fontWeight: 800, margin: "0 0 0.25rem" }}>
                    {tier.title}
                  </h3>
                  <p style={{ margin: "0 0 1.25rem", fontSize: "0.9rem", color: tier.highlight ? "#cbd5e1" : "#64748b", fontWeight: 600 }}>
                    {tier.subtitle}
                  </p>

                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.75rem", flexGrow: 1, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {tier.features.map((f, fIdx) => (
                      <li key={fIdx} style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem", fontSize: "0.92rem", lineHeight: 1.5, color: tier.highlight ? "#f1f5f9" : "#334155" }}>
                        <CheckCircle2 size={17} color={tier.highlight ? "#ffc928" : "#155eef"} style={{ flexShrink: 0, marginTop: "3px" }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/447776899913?text=${encodeURIComponent(`Hi Coach James, I would like to enquire about ${tier.badge} (${tier.title}) for the 13-Week Transformation!`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "block",
                      textAlign: "center",
                      background: tier.highlight ? "#ffc928" : "#071a2b",
                      color: tier.highlight ? "#071a2b" : "#ffffff",
                      fontWeight: 800,
                      padding: "0.9rem 1.2rem",
                      borderRadius: "12px",
                      textDecoration: "none",
                      fontSize: "0.92rem",
                    }}
                  >
                    Enquire About {tier.badge.split("•")[0].trim()} &rarr;
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <motion.div
            className="meal-plans-cta"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              textAlign: "center",
              backgroundColor: "rgba(255, 201, 40, 0.05)",
              border: "1px solid rgba(255, 201, 40, 0.2)",
              borderRadius: "24px",
              padding: "4rem 2rem",
            }}
          >
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontFamily: "var(--font-primary)", fontWeight: "800", marginBottom: "1rem", textTransform: "uppercase", color: "var(--color-deep-navy)" }}>
              Ready to <span style={{ color: "var(--color-primary)" }}>Commit?</span>
            </h2>
            <p style={{ maxWidth: "660px", margin: "0 auto 2.5rem auto", color: "#475467", fontSize: "1.125rem", lineHeight: "1.6" }}>
              Select your meal plan and pair it with our 13-week coaching program: Week 1 is preparation, followed by 12 weeks of momentum, hard work, and mental &amp; physical discipline.
            </p>
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "1rem" }}>
              <button
                type="button"
                onClick={openQuestionnaire}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  backgroundColor: "#071a2b",
                  color: "#ffc928",
                  border: "none",
                  fontWeight: "700",
                  padding: "1rem 2rem",
                  borderRadius: "50px",
                  fontSize: "1.02rem",
                  cursor: "pointer",
                }}
              >
                <ClipboardCheck size={18} />
                <span>Find Your Tier (Questionnaire)</span>
              </button>
              <a
                href="https://wa.me/447776899913?text=Hi%20Coach%20James%2C%20I%20want%20Personalised%20Access%20to%20your%20Meal%20Plans%20and%20Coaching!"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "var(--color-action-yellow)",
                  color: "#000",
                  fontWeight: "700",
                  padding: "1rem 2.2rem",
                  borderRadius: "50px",
                  textDecoration: "none",
                  fontSize: "1.02rem",
                  boxShadow: "0 10px 20px rgba(255, 201, 40, 0.2)",
                }}
              >
                GET PERSONALISED ACCESS &rarr;
              </a>
            </div>
          </motion.div>
        </div>
      </main>

      {/* TIER RECOMMENDATION QUESTIONNAIRE MODAL */}
      <AnimatePresence>
        {quizOpen && (
          <div
            onClick={() => setQuizOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Meal Plan Tier Recommendation Questionnaire"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              background: "rgba(7, 26, 43, 0.72)",
              backdropFilter: "blur(5px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1rem",
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: "560px",
                maxHeight: "90svh",
                overflowY: "auto",
                background: "#ffffff",
                borderRadius: "22px",
                borderTop: "5px solid #ffc928",
                padding: "2rem 1.75rem",
                position: "relative",
                boxShadow: "0 25px 60px rgba(7, 26, 43, 0.35)",
              }}
            >
              <button
                type="button"
                onClick={() => setQuizOpen(false)}
                aria-label="Close questionnaire"
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  border: "none",
                  background: "#f1f5f9",
                  color: "#071a2b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>

              {!showResult ? (
                <div>
                  <div style={{ fontSize: "0.76rem", fontWeight: 800, color: "#155eef", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                    Question {step + 1} of {TIER_QUESTIONNAIRE.length} &bull; Tier Assessment
                  </div>
                  <div style={{ height: "6px", background: "#e2e8f0", borderRadius: "999px", overflow: "hidden", marginBottom: "1.25rem" }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${((step + 1) / TIER_QUESTIONNAIRE.length) * 100}%`,
                        background: "#155eef",
                        transition: "width 0.3s ease",
                      }}
                    />
                  </div>

                  <h3 style={{ fontFamily: "var(--font-primary)", fontSize: "1.35rem", fontWeight: 800, color: "#071a2b", margin: "0 0 1.15rem", lineHeight: 1.3 }}>
                    {TIER_QUESTIONNAIRE[step].question}
                  </h3>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {TIER_QUESTIONNAIRE[step].options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectAnswer(TIER_QUESTIONNAIRE[step].id, opt)}
                        style={{
                          textAlign: "left",
                          padding: "0.95rem 1.1rem",
                          borderRadius: "12px",
                          border: "1px solid #cbd5e1",
                          background: "#f8fafc",
                          color: "#071a2b",
                          fontWeight: 600,
                          fontSize: "0.94rem",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.5rem",
                        }}
                      >
                        <span>{opt}</span>
                        <ArrowRight size={16} color="#155eef" style={{ flexShrink: 0 }} />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      background: "#ffc928",
                      color: "#071a2b",
                      padding: "0.35rem 0.85rem",
                      borderRadius: "999px",
                      fontSize: "0.74rem",
                      fontWeight: 900,
                      letterSpacing: "0.06em",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <ShieldCheck size={14} />
                    <span>RECOMMENDED FOR YOU: TIER 3 (MOST COMPREHENSIVE VIP)</span>
                  </div>

                  <h3 style={{ fontFamily: "var(--font-primary)", fontSize: "1.5rem", fontWeight: 900, color: "#071a2b", margin: "0 0 0.65rem" }}>
                    Your Best Match: Tier 3 — 13-Week VIP Transformation
                  </h3>

                  <div
                    style={{
                      background: "#fffbeb",
                      borderLeft: "4px solid #ffc928",
                      padding: "0.95rem 1rem",
                      borderRadius: "10px",
                      marginBottom: "1rem",
                      fontSize: "0.92rem",
                      color: "#78350f",
                      lineHeight: 1.55,
                    }}
                  >
                    <strong>Why Tier 3 Is Recommended:</strong> Based on your answers,{" "}
                    <strong>your eating habits need to be completely reset</strong> in order for you to reach your goal within 13 weeks—with full meal accountability, unlimited 1-on-1 gym coaching, and 24-hour support.
                  </div>

                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.15rem", display: "flex", flexDirection: "column", gap: "0.45rem", fontSize: "0.86rem", color: "#334155" }}>
                    {COACHING_TIERS[2].features.map((feat, i) => (
                      <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.45rem" }}>
                        <CheckCircle2 size={15} color="#155eef" style={{ flexShrink: 0, marginTop: "2px" }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {status.type === "success" ? (
                    <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "12px", padding: "1rem", color: "#166534", fontWeight: 600, fontSize: "0.9rem" }}>
                      <CheckCircle2 size={16} style={{ verticalAlign: "middle", marginRight: "6px" }} />
                      {status.text}
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitTier3Enquiry} style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                      <input
                        type="text"
                        placeholder="Your First Name *"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        style={{ padding: "0.75rem 0.9rem", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "0.92rem" }}
                      />
                      <input
                        type="email"
                        placeholder="Your Email Address *"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ padding: "0.75rem 0.9rem", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "0.92rem" }}
                      />
                      <input
                        type="tel"
                        placeholder="WhatsApp / Phone Number (Optional)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        style={{ padding: "0.75rem 0.9rem", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "0.92rem" }}
                      />
                      {status.type === "error" && (
                        <p style={{ margin: 0, color: "#dc2626", fontSize: "0.84rem", fontWeight: 600 }}>{status.text}</p>
                      )}
                      <button
                        type="submit"
                        disabled={sending}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "0.5rem",
                          background: "#ffc928",
                          color: "#071a2b",
                          border: "none",
                          borderRadius: "12px",
                          padding: "0.85rem 1.2rem",
                          fontWeight: 800,
                          fontSize: "0.95rem",
                          cursor: "pointer",
                        }}
                      >
                        <Send size={16} />
                        <span>{sending ? "Sending Recommendation..." : "Email My Tier 3 Plan & Enquire Now →"}</span>
                      </button>
                    </form>
                  )}

                  <div style={{ textAlign: "center", marginTop: "0.85rem" }}>
                    <a
                      href="https://wa.me/447776899913?text=Hi%20Coach%20James%2C%20I%20took%20the%20Meal%20Plan%20Questionnaire%20and%20got%20recommended%20Tier%203!"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#155eef", fontWeight: 700, fontSize: "0.86rem", textDecoration: "underline" }}
                    >
                      Or Message Coach James Directly on WhatsApp &rarr;
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
