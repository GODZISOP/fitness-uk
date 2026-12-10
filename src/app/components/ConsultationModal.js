"use client";

import React, { useState } from "react";
import { X, Calendar, CheckCircle2, Send, ExternalLink } from "lucide-react";

const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || "";

export default function ConsultationModal({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState("Morning (8am – 12pm UK)");
  const [goal, setGoal] = useState("13-Week Transformation (Tier 1–4)");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "consultation_booking",
          name,
          email,
          phone,
          payload: {
            preferredTime,
            goal,
            notes,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Could not submit your request.");
      }
      setStatus({
        type: "success",
        text: "Consultation request received! Check your email for confirmation—Coach James's team will send your calendar slot shortly.",
      });
      setName("");
      setEmail("");
      setPhone("");
      setNotes("");
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message || "Something went wrong. Please try again or WhatsApp +44 7776899913.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Book Free Consultation"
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
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "500px",
          maxHeight: "90svh",
          overflowY: "auto",
          background: "#071324",
          border: "1px solid rgba(56, 189, 248, 0.35)",
          borderRadius: "20px",
          borderTop: "5px solid #1ea7ff",
          padding: "2rem 1.75rem",
          position: "relative",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
          fontFamily: "var(--font-inter), sans-serif",
          color: "#ffffff",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            width: "34px",
            height: "34px",
            borderRadius: "50%",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            background: "rgba(15, 34, 66, 0.85)",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <X size={18} />
        </button>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "rgba(29, 155, 240, 0.16)",
            border: "1px solid rgba(56, 189, 248, 0.35)",
            color: "#38bdf8",
            padding: "4px 10px",
            borderRadius: "999px",
            fontSize: "11px",
            fontWeight: 800,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: "0.75rem",
          }}
        >
          <Calendar size={13} />
          <span>FREE 1-ON-1 STRATEGY CONSULTATION</span>
        </div>

        <h3
          style={{
            fontFamily: "var(--font-outfit), sans-serif",
            fontSize: "1.5rem",
            fontWeight: 900,
            margin: "0 0 0.45rem",
            lineHeight: 1.2,
          }}
        >
          Book Your Free Consultation
        </h3>

        <p style={{ fontSize: "0.92rem", color: "#cbd5e1", lineHeight: 1.55, margin: "0 0 1.25rem" }}>
          Tell us about your fitness goals and preferred time. We&apos;ll send confirmation directly to your inbox and share Coach James&apos;s booking link.
        </p>

        {CALENDLY_URL ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                background: "linear-gradient(90deg, #0284c7, #2563eb)",
                color: "#ffffff",
                fontWeight: 800,
                padding: "0.95rem 1.4rem",
                borderRadius: "12px",
                textDecoration: "none",
                fontSize: "1rem",
              }}
            >
              <span>Select Your Time on Calendly</span>
              <ExternalLink size={17} />
            </a>
          </div>
        ) : status.type === "success" ? (
          <div
            style={{
              background: "#f0fdf4",
              border: "1px solid #86efac",
              borderRadius: "14px",
              padding: "1.2rem",
              color: "#166534",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontWeight: 800, marginBottom: "0.4rem" }}>
              <CheckCircle2 size={18} /> Request Confirmed!
            </div>
            <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.55 }}>{status.text}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <input
              type="text"
              placeholder="Full Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ padding: "0.78rem 0.95rem", borderRadius: "10px", border: "1px solid rgba(56, 189, 248, 0.32)", background: "rgba(11, 26, 51, 0.9)", color: "#ffffff", fontSize: "0.94rem" }}
            />
            <input
              type="email"
              placeholder="Email Address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ padding: "0.78rem 0.95rem", borderRadius: "10px", border: "1px solid rgba(56, 189, 248, 0.32)", background: "rgba(11, 26, 51, 0.9)", color: "#ffffff", fontSize: "0.94rem" }}
            />
            <input
              type="tel"
              placeholder="WhatsApp / Mobile Number *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              style={{ padding: "0.78rem 0.95rem", borderRadius: "10px", border: "1px solid rgba(56, 189, 248, 0.32)", background: "rgba(11, 26, 51, 0.9)", color: "#ffffff", fontSize: "0.94rem" }}
            />
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              style={{ padding: "0.78rem 0.95rem", borderRadius: "10px", border: "1px solid rgba(56, 189, 248, 0.32)", fontSize: "0.94rem", background: "#0b1c36", color: "#ffffff" }}
            >
              <option value="13-Week Transformation (Tier 1–4)">13-Week Transformation (Tier 1–4)</option>
              <option value="Tier 4 — 2-Week Egypt Transformation Camp">Tier 4 — 2-Week Egypt Transformation Camp</option>
              <option value="12-Week Over-40 Strength Blueprint">12-Week Over-40 Strength Blueprint</option>
              <option value="Meal Plan & Eating Habit Reset">Meal Plan &amp; Eating Habit Reset</option>
              <option value="1-on-1 Personal Gym Coaching">1-on-1 Personal Gym Coaching</option>
            </select>
            <select
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              style={{ padding: "0.78rem 0.95rem", borderRadius: "10px", border: "1px solid rgba(56, 189, 248, 0.32)", fontSize: "0.94rem", background: "#0b1c36", color: "#ffffff" }}
            >
              <option value="Morning (8am – 12pm UK)">Morning (8am – 12pm UK)</option>
              <option value="Afternoon (12pm – 5pm UK)">Afternoon (12pm – 5pm UK)</option>
              <option value="Evening (5pm – 8pm UK)">Evening (5pm – 8pm UK)</option>
              <option value="Flexible / Anytime">Flexible / Anytime</option>
            </select>
            <textarea
              rows={2}
              placeholder="Anything you'd like Coach James to know? (Optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={{ padding: "0.78rem 0.95rem", borderRadius: "10px", border: "1px solid rgba(56, 189, 248, 0.32)", background: "rgba(11, 26, 51, 0.9)", color: "#ffffff", fontSize: "0.92rem", resize: "vertical" }}
            />
            {status.type === "error" && (
              <p style={{ margin: 0, color: "#f87171", fontSize: "0.85rem", fontWeight: 600 }}>{status.text}</p>
            )}
            <button
              type="submit"
              disabled={submitting}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                background: "linear-gradient(90deg, #0284c7, #2563eb)",
                color: "#ffffff",
                border: "none",
                borderRadius: "12px",
                padding: "0.92rem 1.25rem",
                fontWeight: 800,
                fontSize: "0.96rem",
                cursor: "pointer",
              }}
            >
              <Send size={16} />
              <span>{submitting ? "Booking..." : "Request Free Consultation →"}</span>
            </button>
            <p style={{ margin: 0, fontSize: "0.76rem", color: "#64748b", textAlign: "center" }}>
              Direct Calendly calendar sync connecting shortly &bull; Instant email confirmation
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
