"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  X,
  Flame,
  CheckCircle2,
  Mail,
  Calculator,
  ClipboardCheck,
  Dumbbell,
  ArrowRight,
} from "lucide-react";
import "../blueprint/blueprint.css";

// ─── Storage Keys & Timing ────────────────────────────────────────────────────
const SHOWN_KEY        = "wfz_popup_last_shown_v3";   // localStorage – once shown, don't repeat for 14 days
const SUPPRESS_KEY     = "wfz_lead_popup_suppressed"; // localStorage – permanent after form submit
const LAST_VARIANT_KEY = "wfz_popup_last_variant_v3"; // localStorage – avoid showing same offer twice
const COOLDOWN_MS      = 14 * 24 * 60 * 60 * 1000;    // 14 days

const ARM_DELAY_MS     = 4000; // Never trigger right on page load
const MIN_SCROLL_PX    = 240;  // User must have actually scrolled down first
const SCROLL_RATIO     = 0.35; // Trigger after ~35% scroll down the page

// Routes where popup must NOT show
const EXCLUDED_PREFIXES = [
  "/admin",
  "/resources",
  "/blueprint",
  "/protein-calculator-women-over-40",
  "/training-split-quiz",
];

// ─── Rotating Popup Variants (Different Page Offers / Forms) ──────────────────
const POPUP_VARIANTS = [
  {
    id: "lower_body_card",
    mode: "form",
    leadType: "free_lower_body_card",
    badge: "FREE TRAINING CARD",
    accent: "#38bdf8",
    title: 'Get Our Free "4-Week Joint-Friendly Lower Body Card"',
    description:
      "Build strong glutes and pain-free knees without flaring up your lower back. Enter your email and we'll send the step-by-step routine straight to your inbox.",
    buttonLabel: "Send Me the Free Lower Body Card →",
    sendingLabel: "Sending Card...",
    successText:
      "Sent! Check your inbox — your Free 4-Week Joint-Friendly Lower Body Card is waiting.",
    dismissLabel: "No thanks, I'll pass on the free card",
  },
  {
    id: "blueprint_priority",
    mode: "form",
    leadType: "blueprint_reservation",
    badge: "WOMEN OVER 40 • 12-WEEK BLUEPRINT",
    accent: "#155eef",
    title: 'Reserve Your Spot in the 12-Week "20-Year Evolution" Blueprint',
    description:
      "Stop training like you're 22. Get our structured 12-week strength & joint-mobility system, visual workout cards, and personal form checks sent to your inbox.",
    buttonLabel: "Send Me Blueprint Details & Reserve Spot →",
    sendingLabel: "Reserving...",
    successText:
      "Confirmed! Check your inbox — we've sent your 12-Week Blueprint details and priority spot confirmation.",
    secondaryLink: { href: "/blueprint", label: "Or view the full 12-Week Blueprint page →" },
    dismissLabel: "No thanks, maybe later",
  },
  {
    id: "protein_calculator",
    mode: "link",
    badge: "FREE OVER-40 NUTRITION TOOL",
    accent: "#10b981",
    icon: "calculator",
    title: "How Much Protein Do You Actually Need After 40?",
    description:
      "Guessing your calories stalls fat loss and muscle tone. Use our free science-backed Over-40 Calculator to get your exact daily protein, carb, and calorie targets in 30 seconds.",
    ctaHref: "/protein-calculator-women-over-40",
    ctaLabel: "Calculate My Daily Protein Now →",
    highlights: [
      "Tailored for women over 40 & perimenopause",
      "Instant calorie + macro breakdown (kg or lbs)",
      "Free results emailed straight to your inbox",
    ],
    dismissLabel: "No thanks, I already know my macros",
  },
  {
    id: "training_split_quiz",
    mode: "link",
    badge: "60-SECOND PERSONALIZED QUIZ",
    accent: "#f59e0b",
    icon: "quiz",
    title: "Not Sure Which Workout Split Fits Your Week?",
    description:
      "Take our 60-second Training Split Quiz to discover the ideal weekly schedule for your joints, recovery, and busy lifestyle — without burning out.",
    ctaHref: "/training-split-quiz",
    ctaLabel: "Take the 60-Second Split Quiz →",
    highlights: [
      "5 quick questions (takes under 1 minute)",
      "Custom 3-day or 4-day recommendation",
      "Free plan summary emailed to you automatically",
    ],
    dismissLabel: "No thanks, I'll browse first",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, val) {
  try {
    window.localStorage.setItem(key, val);
  } catch {
    /* ignore */
  }
}

function isCooldownActive() {
  const ts = readStorage(SHOWN_KEY);
  if (!ts) return false;
  return Date.now() - Number(ts) < COOLDOWN_MS;
}

function isPermanentlySuppressed() {
  return readStorage(SUPPRESS_KEY) === "1";
}

function pickRandomVariant() {
  const lastId = readStorage(LAST_VARIANT_KEY);
  const pool = POPUP_VARIANTS.filter((v) => v.id !== lastId);
  const candidates = pool.length > 0 ? pool : POPUP_VARIANTS;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function LeadCapturePopup() {
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [variant, setVariant] = useState(POPUP_VARIANTS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isMobile, setIsMobile] = useState(false);
  const triggeredRef = useRef(false);

  const isExcluded = EXCLUDED_PREFIXES.some((p) => pathname?.startsWith(p));

  // ── Trigger logic: never on load; only after user scrolls down ───────────
  useEffect(() => {
    if (isExcluded || typeof window === "undefined") return;
    if (isPermanentlySuppressed()) return;
    if (isCooldownActive()) return;

    triggeredRef.current = false;

    const openOnce = () => {
      if (triggeredRef.current) return;
      triggeredRef.current = true;

      const chosen = pickRandomVariant();
      setIsMobile(window.innerWidth < 640);
      setVariant(chosen);
      setStatus({ type: "", text: "" });
      setIsOpen(true);

      // Mark immediately as shown so it does NOT keep popping up again
      writeStorage(SHOWN_KEY, String(Date.now()));
      writeStorage(LAST_VARIANT_KEY, chosen.id);
    };

    // Desktop exit-intent: only after user has actually scrolled down first
    const handleMouseLeave = (e) => {
      if (window.innerWidth >= 640 && window.scrollY >= MIN_SCROLL_PX && e.clientY <= 12) {
        openOnce();
      }
    };

    // Scroll trigger: user scrolls ~35% down and at least 240px
    const handleScroll = () => {
      if (window.scrollY < MIN_SCROLL_PX) return;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH <= 0) return;
      if (window.scrollY / docH >= SCROLL_RATIO) {
        openOnce();
      }
    };

    const armTimer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
      window.addEventListener("scroll", handleScroll, { passive: true });
    }, ARM_DELAY_MS);

    return () => {
      clearTimeout(armTimer);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isExcluded]);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleClose = () => {
    setIsOpen(false);
    writeStorage(SHOWN_KEY, String(Date.now()));
  };

  const handleNavigateOffer = (href) => {
    setIsOpen(false);
    writeStorage(SHOWN_KEY, String(Date.now()));
    router.push(href);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });

    try {
      const payload =
        variant.leadType === "blueprint_reservation"
          ? {
              paymentPreference: "Priority Interest (Popup)",
              includeTowelBump: false,
              totalEstimate: "£299",
              sourcePage: pathname || "/",
            }
          : { sourcePage: pathname || "/" };

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: variant.leadType,
          name,
          email,
          payload,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Could not send request.");

      setStatus({ type: "success", text: variant.successText });
      setName("");
      setEmail("");
      writeStorage(SUPPRESS_KEY, "1");
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message || "Something went wrong. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  if (!isOpen || isExcluded) return null;

  const overlayStyle = {
    position: "fixed",
    inset: 0,
    zIndex: 9999,
    display: "flex",
    alignItems: isMobile ? "flex-end" : "center",
    justifyContent: "center",
    background: "rgba(7,26,43,0.68)",
    backdropFilter: "blur(4px)",
    padding: isMobile ? 0 : "1rem",
  };

  const cardStyle = isMobile
    ? {
        width: "100%",
        maxHeight: "92svh",
        overflowY: "auto",
    borderRadius: "20px 20px 0 0",
    padding: "1.5rem 1.25rem 2rem",
    background: "#071324",
    color: "#ffffff",
    border: "1px solid rgba(56, 189, 248, 0.35)",
    borderTop: `5px solid ${variant.accent}`,
    position: "relative",
    animation: "wfzSlideUp 0.35s cubic-bezier(0.32,0.72,0,1) both",
  }
  : {
    width: "100%",
    maxWidth: "470px",
    borderRadius: "20px",
    padding: "2rem 1.75rem",
    background: "#071324",
    color: "#ffffff",
    border: "1px solid rgba(56, 189, 248, 0.35)",
    borderTop: `5px solid ${variant.accent}`,
        position: "relative",
        animation: "wfzFadeIn 0.3s ease both",
      };

  const renderBadgeIcon = () => {
    if (variant.icon === "calculator") return <Calculator size={13} />;
    if (variant.icon === "quiz") return <ClipboardCheck size={13} />;
    if (variant.id === "blueprint_priority") return <Dumbbell size={13} />;
    return <Flame size={13} />;
  };

  return (
    <>
      <style>{`
        @keyframes wfzSlideUp {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes wfzFadeIn {
          from { opacity: 0; transform: scale(0.95) translateY(16px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);    }
        }
      `}</style>

      <div
        style={overlayStyle}
        onClick={handleClose}
        role="dialog"
        aria-modal="true"
        aria-label={variant.title}
      >
        <div style={cardStyle} onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="bp-modal-close"
            onClick={handleClose}
            aria-label="Close popup"
          >
            <X size={18} />
          </button>

          <div className="bp-eyebrow" style={{ marginBottom: "0.75rem" }}>
            {renderBadgeIcon()}
            <span>{variant.badge}</span>
          </div>

          <h3
            style={{
              fontFamily: "var(--font-outfit), sans-serif",
              fontSize: isMobile ? "1.32rem" : "1.52rem",
              fontWeight: 900,
              lineHeight: 1.2,
              color: "#ffffff",
              margin: "0 0 0.65rem",
            }}
          >
            {variant.title}
          </h3>

          <p
            style={{
              fontSize: "0.94rem",
              color: "#cbd5e1",
              lineHeight: 1.6,
              marginBottom: "1.15rem",
            }}
          >
            {variant.description}
          </p>

          {variant.mode === "form" ? (
            status.type === "success" ? (
              <div
                style={{
                  background: "#f0fdf4",
                  border: "1px solid #86efac",
                  borderRadius: "14px",
                  padding: "1.15rem",
                  color: "#166534",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                }}
              >
                <CheckCircle2
                  size={18}
                  style={{ verticalAlign: "middle", marginRight: "6px" }}
                />
                {status.text}
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
              >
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
                  <p
                    style={{
                      margin: 0,
                      color: "#dc2626",
                      fontSize: "0.86rem",
                      fontWeight: 600,
                    }}
                  >
                    {status.text}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="bp-cta-btn"
                  style={{ width: "100%" }}
                >
                  <Mail size={17} />
                  <span>{sending ? variant.sendingLabel : variant.buttonLabel}</span>
                </button>
              </form>
            )
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {Array.isArray(variant.highlights) && (
                <ul
                  style={{
                    margin: 0,
                    padding: "0.85rem 1rem",
                    background: "rgba(11, 26, 51, 0.85)",
                    borderRadius: "12px",
                    border: "1px solid rgba(56, 189, 248, 0.25)",
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.45rem",
                    fontSize: "0.88rem",
                    color: "#cbd5e1",
                    fontWeight: 500,
                  }}
                >
                  {variant.highlights.map((item, idx) => (
                    <li key={idx} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <CheckCircle2 size={15} color="#10b981" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              <button
                type="button"
                onClick={() => handleNavigateOffer(variant.ctaHref)}
                className="bp-cta-btn"
                style={{ width: "100%" }}
              >
                <span>{variant.ctaLabel}</span>
                <ArrowRight size={17} />
              </button>
            </div>
          )}

          {variant.secondaryLink && status.type !== "success" && (
            <p style={{ margin: "0.85rem 0 0", textAlign: "center" }}>
              <button
                type="button"
                onClick={() => handleNavigateOffer(variant.secondaryLink.href)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#155eef",
                  fontSize: "0.84rem",
                  fontWeight: 700,
                  padding: 0,
                }}
              >
                {variant.secondaryLink.label}
              </button>
            </p>
          )}

          <p
            style={{
              margin: "0.85rem 0 0",
              fontSize: "0.78rem",
              color: "#64748b",
              textAlign: "center",
            }}
          >
            Instant delivery &bull; Zero spam &bull; Unsubscribe anytime
          </p>

          {status.type !== "success" && (
            <p style={{ margin: "0.55rem 0 0", textAlign: "center" }}>
              <button
                type="button"
                onClick={handleClose}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#94a3b8",
                  fontSize: "0.78rem",
                  textDecoration: "underline",
                  padding: 0,
                }}
              >
                {variant.dismissLabel}
              </button>
            </p>
          )}
        </div>
      </div>
    </>
  );
}
