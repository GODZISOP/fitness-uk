"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Dumbbell,
  Video,
  Utensils,
  Activity,
  Users,
  Layers,
  ChevronDown,
  Calculator,
  ClipboardCheck,
  X,
  ArrowRight,
  Gift,
  AlertCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import evolutionPoster from "../hero-20-years-v2.jpg";
import "./blueprint.css";

const PROBLEM_POINTS = [
  "Your joints ache after workouts instead of feeling energized.",
  "The scale won't budge, or your body composition feels softer around the midsection no matter how much cardio you do.",
  "You feel lost on the gym floor—unsure how many sets each muscle actually needs, how heavy to lift, or whether your squat and hinge form is helping or hurting you.",
  "You're tired of starting over every Monday because the plan you're following isn't built for real life, work, and recovery after 40.",
];

const ROADMAP_PHASES = [
  {
    phase: "Phase 1 (Weeks 1–4)",
    title: "Foundation, Joint Mobility & Movement Mastery",
    focus:
      "Unlocking tight hips, ankles, and thoracic spine while dialing in bullet-proof form on foundational lifts.",
    outcome:
      "Daily stiffness fades, lower-back tension drops, and you build rock-solid confidence on every movement pattern—from joint-friendly squat variations to controlled Romanian deadlifts.",
  },
  {
    phase: "Phase 2 (Weeks 5–8)",
    title: "Progressive Strength & Lean Muscle Hypertrophy",
    focus:
      "Applying optimal weekly volume per muscle group (no junk volume!) to sculpt lean muscle and fire up your resting metabolism.",
    outcome:
      "Clothes fit looser around the waist, arms and shoulders show visible definition, and you start lifting weights you used to walk past.",
  },
  {
    phase: "Phase 3 (Weeks 9–12)",
    title: "Metabolic Power, Resilience & Longevity",
    focus:
      "Integrating strength endurance, unilateral balance work, and peak progressive overload without frying your nervous system.",
    outcome:
      "All-day energy surges, deep restorative sleep becomes your new normal, and you finish Week 12 with a sustainable blueprint you can run for life.",
  },
];

const INCLUDED_FEATURES = [
  {
    icon: Dumbbell,
    title: "1. The Complete 12-Week Structured Training Program (3 or 4 Days/Week Options)",
    bullets: [
      "Flexible scheduling designed around busy careers and family life—each session takes just 45 to 55 minutes.",
      "Clear gym-floor AND dumbbell-only home alternatives for every single exercise.",
    ],
  },
  {
    icon: Layers,
    title: "2. The Official WFZ Visual Workout Card Deck (Digital + Printable PDFs)",
    bullets: [
      "Never waste time scrubbing through long videos mid-set. Pull up our signature step-by-step visual exercise cards right on your phone—covering Chest, Back, Shoulders, Biceps, Triceps, Glutes, and Legs—with exact anatomical cues, sets, reps, and rest timers.",
    ],
  },
  {
    icon: Video,
    title: "3. Private Video Form Checks & Coaching Feedback",
    bullets: [
      "Unsure about your squat depth or hip-hinge mechanics? Submit short training clips directly for personalized coaching feedback so you lift with 100% confidence and zero guesswork.",
    ],
  },
  {
    icon: Utensils,
    title: "4. The Over-40 Nutrition & Protein Blueprint (No Fad Dieting)",
    bullets: [
      "Simple, high-protein meal frameworks calibrated for hormone balance, muscle retention, and steady fat loss—without banning your favorite foods or eating out with family.",
    ],
  },
  {
    icon: Activity,
    title: '5. 10-Minute Daily "Bulletproof Joints" Mobility Flows',
    bullets: [
      "Quick morning or pre-workout routines targeting knees, hips, and shoulders so you feel warm, fluid, and ready to lift.",
    ],
  },
  {
    icon: Users,
    title: "6. Direct Access to the Private WFZ Cohort Community",
    bullets: [
      "Train alongside a supportive group of women over 40 across the UK who are lifting each other up, sharing wins, and staying accountable every single week.",
    ],
  },
];

const BONUSES = [
  {
    number: "BONUS #1",
    value: "Value: £29",
    title: 'The "How Many Sets Each Muscle Actually Needs" Cheat Sheet',
    desc: "Stop wasting time on endless, ineffective exercises. See the exact weekly volume sweet spot for women over 40.",
  },
  {
    number: "BONUS #2",
    value: "Value: £39",
    title: "Deep Squat & Glute Activation Progression Guide",
    desc: "Step-by-step drills to build strong, sculpted glutes and pain-free knees at any starting mobility level.",
  },
  {
    number: "BONUS #3",
    value: "Value: £97",
    title: "Lifetime Access to All Future Program Updates",
    desc: "Buy once, own it forever. Re-run the 12-week cycle whenever you want to level up.",
  },
];

const FAQS = [
  {
    q: "I haven't lifted weights in years (or ever). Is this suitable for beginners?",
    a: "Yes. Every exercise in the WFZ Visual Card Deck includes step-by-step form cues and scaled progressions. You start at your current strength level and build safely week by week.",
  },
  {
    q: "I have cranky knees or a sensitive lower back. Can I still do this?",
    a: "Absolutely. This program was specifically built around joint-friendly biomechanics—teaching you how to brace properly, load your glutes and hamstrings safely, and modify range of motion while your mobility improves.",
  },
  {
    q: "Do I need a full commercial gym membership?",
    a: "While a standard gym gives you access to barbells, cables, and machines, every single workout includes a Dumbbell & Bench Home Alternative so you never miss a session.",
  },
  {
    q: "How much time does this take each week?",
    a: "Just 3 to 4 workouts per week, lasting 45–55 minutes each. No two-hour gym marathons or endless cardio required.",
  },
  {
    q: "How quickly do I get access after joining?",
    a: "Immediately. Within 60 seconds of completing checkout, your login details, 12-week schedule, and downloadable World Fitness Zone Workout Cards land straight in your inbox.",
  },
];

export default function BlueprintPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [includeTowelBump, setIncludeTowelBump] = useState(false);
  const [paymentPlan, setPaymentPlan] = useState("one-time");
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const totalAmount = includeTowelBump ? "£316.99" : "£299";
  const paymentPreferenceLabel =
    paymentPlan === "klarna"
      ? "3 interest-free monthly payments of £99.67 (Klarna / Clearpay)"
      : "One-Time Investment (£299)";

  const handleOpenEnroll = () => {
    setStatus({ type: "", text: "" });
    setIsEnrollOpen(true);
  };

  const handleReserveSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "blueprint_reservation",
          name,
          email,
          phone,
          payload: {
            paymentPreference: paymentPreferenceLabel,
            includeTowelBump,
            totalEstimate: totalAmount,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Could not submit your reservation.");
      }
      setStatus({
        type: "success",
        text: "Spot reserved! We have automatically sent your confirmation details to your email inbox.",
      });
      setName("");
      setEmail("");
      setPhone("");
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message || "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar isScrolled={isScrolled} />

      <div className="bp-page">
        {/* SECTION 1: HERO ABOVE THE FOLD */}
        <section className="bp-hero">
          <div className="bp-container">
            <div className="bp-hero-grid">
              <div>
                <div className="bp-eyebrow">
                  <Sparkles size={14} />
                  <span>FOR WOMEN OVER 40 READY FOR REAL, LASTING STRENGTH</span>
                </div>

                <h1 className="bp-hero-title">
                  Stop Training Like You&apos;re 22. Start Building the Strongest, Most Resilient Body of Your Life After 40.
                </h1>

                <p className="bp-hero-sub">
                  No punishing 6-day bootcamps. No starvation diets. No wrecked knees or lower back flare-ups. Follow the exact 12-week progressive strength and joint-mobility system distilled from 20+ years of real-world coaching and personal transformation—complete with step-by-step visual workout cards and personal form checks.
                </p>

                <button type="button" onClick={handleOpenEnroll} className="bp-cta-btn">
                  <span>Join the 12-Week Blueprint — £299 (or 3 interest-free payments of £99.67 with Klarna)</span>
                  <ArrowRight size={18} />
                </button>

                <div className="bp-microcopy">
                  <span>Instant digital access</span>
                  <span>&bull;</span>
                  <span>30-Day &ldquo;Feel Stronger or Full Refund&rdquo; Guarantee</span>
                  <span>&bull;</span>
                  <span>Limited Cohort Spots</span>
                </div>
              </div>

              <div className="bp-hero-visual">
                <div className="bp-poster-wrap">
                  <Image
                    src={evolutionPoster}
                    alt="Year 1 to Year 10 to Year 20 - 20 Years. No Shortcuts. Just Evolution."
                    className="bp-poster-img"
                    priority
                  />
                </div>
                <div className="bp-poster-caption">
                  Year 1 &rarr; Year 10 &rarr; Year 20 &bull; &ldquo;20 Years. No Shortcuts. Just Evolution.&rdquo;
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FREE OVER-40 TOOLS STRIP */}
        <div className="bp-tools-strip">
          <div className="bp-container bp-tools-strip-inner">
            <div style={{ fontSize: "0.92rem", fontWeight: 700 }}>
              Free Over-40 Interactive Tools (Instant Results + Emailed to Your Inbox):
            </div>
            <div className="bp-tools-links">
              <Link href="/protein-calculator-women-over-40" className="bp-tool-pill">
                <Calculator size={15} /> Over-40 Protein &amp; Calorie Calculator
              </Link>
              <Link href="/training-split-quiz" className="bp-tool-pill">
                <ClipboardCheck size={15} /> 60-Second Training Split Quiz
              </Link>
            </div>
          </div>
        </div>

        {/* SECTION 2: THE PROBLEM & EMPATHY HOOK */}
        <section className="bp-section bp-section-soft">
          <div className="bp-container">
            <div className="bp-heading-center">
              <span className="bp-kicker">Why Random Workouts Backfire</span>
              <h2 className="bp-h2">Does This Sound Familiar?</h2>
              <p className="bp-lead">
                You&apos;re not lazy. You&apos;ve put in the work. Maybe you&apos;ve tried the 30-day HIIT challenges, cut carbs until you were exhausted, or followed generic workouts designed by 23-year-old influencers who don&apos;t know what a stiff lower back or perimenopausal fatigue feels like.
              </p>
            </div>

            <p style={{ textAlign: "center", fontWeight: 700, fontSize: "1.05rem", color: "#071a2b", marginBottom: "0.5rem" }}>
              And yet, despite all that effort:
            </p>

            <div className="bp-problem-grid">
              {PROBLEM_POINTS.map((point, idx) => (
                <div key={idx} className="bp-problem-card">
                  <AlertCircle size={22} color="#ef4444" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <p style={{ margin: 0, fontSize: "0.98rem", lineHeight: 1.6, color: "#172033", fontWeight: 500 }}>
                    {point}
                  </p>
                </div>
              ))}
            </div>

            <div className="bp-truth-box">
              <h3 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.4rem", fontWeight: 800, color: "#ffc928", marginBottom: "0.65rem" }}>
                Here is the truth nobody tells women over 40:
              </h3>
              <p style={{ margin: 0, fontSize: "1.05rem", lineHeight: 1.7, color: "rgba(255,255,255,0.92)" }}>
                Your body isn&apos;t broken—your programming is outdated. After 40, shifting hormones and natural muscle decline mean random sweat sessions backfire. You don&apos;t need more exhaustion. You need intelligent mechanical tension, joint-friendly biomechanics, and progressive overload tailored to your physiology.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: THE SOLUTION & AUTHORITY */}
        <section className="bp-section bp-section-navy">
          <div className="bp-container">
            <div className="bp-heading-center" style={{ marginBottom: "1.5rem" }}>
              <span className="bp-kicker">World Fitness Zone • Est. 2007</span>
              <h2 className="bp-h2">Built on 20 Years of Consistency—Not Overnight Fads</h2>
              <p className="bp-lead">
                Most fitness programs are thrown together in a weekend to chase a trend. The 12-Week &ldquo;20-Year Evolution&rdquo; Strength &amp; Mobility Blueprint is the exact structured methodology forged over two decades of personal training, biomechanics coaching, and lived consistency at World Fitness Zone.
              </p>
            </div>

            <div className="bp-quote-banner">
              <div style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "clamp(1.45rem, 2.8vw, 2.1rem)", fontWeight: 900, color: "#ffc928", marginBottom: "0.85rem" }}>
                &ldquo;20 Years. No Shortcuts. Just Evolution.&rdquo;
              </div>
              <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.7, color: "rgba(255,255,255,0.9)" }}>
                Sustainable fitness isn&apos;t about surviving a brutal 6-week shred only to burn out in week 7. It&apos;s about mastering the fundamentals—deep, pain-free squats, strong glutes and posterior chain, resilient shoulders, and a core that protects your spine—so you look and feel unstoppable at 45, 55, 65, and beyond.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: THE 12-WEEK ROADMAP */}
        <section className="bp-section">
          <div className="bp-container">
            <div className="bp-heading-center">
              <span className="bp-kicker">Progressive Adaptation</span>
              <h2 className="bp-h2">How Your Body Evolves Over the Next 12 Weeks</h2>
              <p className="bp-lead">
                We don&apos;t throw you into the deep end on Day 1. Every four weeks builds systematically on the last so your tendons, joints, and nervous system adapt safely while your strength skyrockets.
              </p>
            </div>

            <div className="bp-grid-3">
              {ROADMAP_PHASES.map((item, idx) => (
                <div key={idx} className="bp-card">
                  <span className="bp-phase-badge">{item.phase}</span>
                  <h3 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.3rem", fontWeight: 800, color: "#071a2b", lineHeight: 1.25 }}>
                    {item.title}
                  </h3>
                  <div style={{ fontSize: "0.94rem", lineHeight: 1.6, color: "#334155" }}>
                    <strong style={{ color: "#155eef" }}>The Focus:</strong> {item.focus}
                  </div>
                  <div style={{ fontSize: "0.94rem", lineHeight: 1.6, color: "#334155" }}>
                    <strong style={{ color: "#071a2b" }}>What Happens:</strong> {item.outcome}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: WHAT'S INCLUDED */}
        <section className="bp-section bp-section-soft">
          <div className="bp-container">
            <div className="bp-heading-center">
              <span className="bp-kicker">Complete Training Ecosystem</span>
              <h2 className="bp-h2">Everything You Need on the Gym Floor (or at Home)</h2>
              <p className="bp-lead">
                When you enroll today, you get immediate access to the complete World Fitness Zone training ecosystem:
              </p>
            </div>

            <div className="bp-grid-2">
              {INCLUDED_FEATURES.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div key={idx} className="bp-card">
                    <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                      <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#eaf2ff", color: "#155eef", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Icon size={22} />
                      </div>
                      <h3 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.12rem", fontWeight: 800, color: "#071a2b", margin: 0, lineHeight: 1.3 }}>
                        {feat.title}
                      </h3>
                    </div>
                    <ul style={{ margin: "0.4rem 0 0", paddingLeft: "1.1rem", display: "flex", flexDirection: "column", gap: "0.45rem", color: "#475467", fontSize: "0.95rem", lineHeight: 1.6 }}>
                      {feat.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6: BONUS STACK + ORDER BUMP */}
        <section className="bp-section bp-section-navy">
          <div className="bp-container">
            <div className="bp-heading-center">
              <span className="bp-kicker">Fast-Action Enrollment Stack</span>
              <h2 className="bp-h2">Enroll Today &amp; Get These 3 Fast-Action Bonuses Included Free</h2>
            </div>

            <div className="bp-grid-3">
              {BONUSES.map((b, idx) => (
                <div key={idx} className="bp-bonus-card">
                  <span className="bp-bonus-value">{b.number} &bull; {b.value}</span>
                  <h3 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.18rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.6rem", lineHeight: 1.3 }}>
                    {b.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.94rem", lineHeight: 1.6, color: "rgba(255,255,255,0.82)" }}>
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>

            <label className="bp-order-bump">
              <input
                type="checkbox"
                checked={includeTowelBump}
                onChange={(e) => setIncludeTowelBump(e.target.checked)}
              />
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", color: "#b45309", marginBottom: "0.3rem" }}>
                  <Gift size={14} /> Optional Order Bump Add-On (Preview)
                </div>
                <div style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.12rem", fontWeight: 800, color: "#071a2b", marginBottom: "0.35rem" }}>
                  YES! Add the Official World Fitness Zone Double-Sided &ldquo;IN USE&rdquo; Microfiber Gym Towel for just £17.99 (Save £7 off retail)
                </div>
                <p style={{ margin: 0, fontSize: "0.93rem", lineHeight: 1.55, color: "#475569" }}>
                  Never lose your bench or squat rack during a quick water or toilet break again. Features the bold World Fitness Zone logo on one side and a high-visibility &ldquo;IN USE&rdquo; marker on the reverse—delivered straight to your UK door.
                </p>
              </div>
            </label>
          </div>
        </section>

        {/* SECTION 7: PRICING & 30-DAY GUARANTEE */}
        <section className="bp-section">
          <div className="bp-container">
            <div className="bp-pricing-box">
              <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
                <span className="bp-kicker">Transparent UK Pricing</span>
                <h2 className="bp-h2">Ready to Start Your Evolution?</h2>
                <p className="bp-lead">
                  Compare £299 for a complete 12-week coaching blueprint, personal form checks, and lifetime resources against:
                </p>
              </div>

              <div className="bp-grid-2" style={{ marginBottom: "1.75rem" }}>
                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "1.15rem" }}>
                  <strong style={{ color: "#071a2b" }}>3 sessions with a local gym PT:</strong>
                  <p style={{ margin: "0.35rem 0 0", color: "#475467", fontSize: "0.94rem" }}>
                    £180–£240 (and once the hour is over, you&apos;re on your own).
                  </p>
                </div>
                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "1.15rem" }}>
                  <strong style={{ color: "#071a2b" }}>12 weeks of random classes or fad apps:</strong>
                  <p style={{ margin: "0.35rem 0 0", color: "#475467", fontSize: "0.94rem" }}>
                    £250+ with zero customization for your joints or age.
                  </p>
                </div>
              </div>

              <div style={{ textAlign: "center", padding: "1.5rem", background: "#eaf2ff", borderRadius: "18px" }}>
                <div style={{ marginBottom: "1rem" }}>
                  <div className="wfz-toggle-group">
                    <button
                      type="button"
                      className={`wfz-toggle-btn ${paymentPlan === "one-time" ? "active" : ""}`}
                      onClick={() => setPaymentPlan("one-time")}
                    >
                      One-Time: £299
                    </button>
                    <button
                      type="button"
                      className={`wfz-toggle-btn ${paymentPlan === "klarna" ? "active" : ""}`}
                      onClick={() => setPaymentPlan("klarna")}
                    >
                      3 Payments: £99.67 / mo
                    </button>
                  </div>
                </div>

                <div style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 900, color: "#071a2b", marginBottom: "0.5rem" }}>
                  One-Time Investment: £299 (Or 3 monthly payments of £99.67)
                </div>
                {includeTowelBump && (
                  <p style={{ margin: "0 0 1rem", fontWeight: 700, color: "#155eef", fontSize: "0.92rem" }}>
                    + £17.99 Official WFZ &ldquo;IN USE&rdquo; Microfiber Gym Towel Selected (Total: £316.99)
                  </p>
                )}

                <button type="button" onClick={handleOpenEnroll} className="bp-cta-btn">
                  <span>Enroll in the 12-Week Blueprint Now &rarr;</span>
                </button>

                <p style={{ margin: "0.85rem 0 0", fontSize: "0.82rem", color: "#475569", fontWeight: 600 }}>
                  Online card / Apple Pay / Google Pay / Klarna checkout is launching shortly — reserve your spot below for instant email onboarding.
                </p>
              </div>

              <div className="bp-guarantee-card">
                <ShieldCheck size={34} color="#15803d" style={{ flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.2rem", fontWeight: 800, color: "#14532d", margin: "0 0 0.4rem" }}>
                    Our Ironclad 30-Day &ldquo;Feel Stronger or Your Money Back&rdquo; Guarantee
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.65, color: "#166534" }}>
                    Put the 20-Year Evolution Blueprint to the test for a full 30 days. Follow the workouts, use the visual cards on the gym floor, and submit your form checks. If you don&apos;t feel noticeably stronger, more mobile, and more confident in your training within 30 days, simply email us and we will refund 100% of your investment—no awkward questions, no hoops to jump through.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8: FAQ */}
        <section className="bp-section bp-section-soft">
          <div className="bp-container">
            <div className="bp-heading-center">
              <span className="bp-kicker">Questions Answered</span>
              <h2 className="bp-h2">Frequently Asked Questions</h2>
            </div>

            <div className="bp-faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bp-faq-item"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                      <strong style={{ fontSize: "1.02rem", color: "#071a2b" }}>{item.q}</strong>
                      <ChevronDown
                        size={18}
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? "rotate(180deg)" : "none",
                          transition: "transform 0.25s ease",
                        }}
                      />
                    </div>
                    {isOpen && (
                      <p style={{ margin: "0.85rem 0 0", fontSize: "0.95rem", lineHeight: 1.65, color: "#475467" }}>
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ textAlign: "center", marginTop: "3rem" }}>
              <button type="button" onClick={handleOpenEnroll} className="bp-cta-btn">
                <span>Yes — I&apos;m Ready to Start My 12-Week Transformation (£299) &rarr;</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* SPOT RESERVATION MODAL (PRE-CHECKOUT) */}
      {isEnrollOpen && (
        <div className="bp-modal-backdrop" onClick={() => setIsEnrollOpen(false)}>
          <div className="bp-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bp-modal-close"
              onClick={() => setIsEnrollOpen(false)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <span className="bp-phase-badge" style={{ marginBottom: "0.65rem" }}>
              Cohort Reservation &bull; Automatic Email
            </span>
            <h3 style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.5rem", fontWeight: 900, marginBottom: "0.5rem" }}>
              Reserve Your 12-Week Blueprint Spot
            </h3>
            <p style={{ fontSize: "0.92rem", color: "#475467", lineHeight: 1.55, marginBottom: "1.25rem" }}>
              Enter your details below to lock in your spot &amp; bonuses. Online card/Klarna checkout is coming soon — we&apos;ll email your confirmation immediately.
            </p>

            <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "0.95rem 1.1rem", marginBottom: "1.15rem", fontSize: "0.9rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                <span>Plan Option:</span>
                <strong>{paymentPlan === "klarna" ? "3x £99.67 (Klarna)" : "£299 One-Time"}</strong>
              </div>
              <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", marginTop: "0.5rem", fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={includeTowelBump}
                  onChange={(e) => setIncludeTowelBump(e.target.checked)}
                />
                <span>Include Official &ldquo;IN USE&rdquo; Gym Towel (+£17.99)</span>
              </label>
            </div>

            {status.type === "success" ? (
              <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "14px", padding: "1.25rem", color: "#166534" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 800, marginBottom: "0.4rem" }}>
                  <CheckCircle2 size={20} /> Confirmation Emailed!
                </div>
                <p style={{ margin: "0 0 1rem", fontSize: "0.94rem", lineHeight: 1.55 }}>{status.text}</p>
                <a
                  href={`https://wa.me/447776899913?text=${encodeURIComponent(
                    `Hi Coach James, I just reserved my spot for the 12-Week Blueprint (${paymentPreferenceLabel}${includeTowelBump ? " + £17.99 Gym Towel" : ""}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bp-cta-btn"
                  style={{ width: "100%", fontSize: "0.92rem", padding: "0.85rem 1.25rem" }}
                >
                  Fast-Track via WhatsApp (+44 7776899913) &rarr;
                </a>
              </div>
            ) : (
              <form onSubmit={handleReserveSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                <input
                  type="text"
                  className="bp-input"
                  placeholder="Your Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  className="bp-input"
                  placeholder="Your Email Address (for instant confirmation)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="tel"
                  className="bp-input"
                  placeholder="WhatsApp / Mobile Number (optional)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {status.type === "error" && (
                  <p style={{ margin: 0, color: "#dc2626", fontSize: "0.88rem", fontWeight: 600 }}>{status.text}</p>
                )}
                <button type="submit" disabled={submitting} className="bp-cta-btn" style={{ width: "100%" }}>
                  {submitting ? "Sending Confirmation..." : `Confirm Spot (${totalAmount}) →`}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
