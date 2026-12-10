"use client";

import React, { useState, useEffect } from "react";
import { Lock, Mail, KeyRound, CheckCircle2, RotateCcw, AlertCircle } from "lucide-react";

const ACCESS_STORAGE_KEY = "wfz_verified_access_v1";

export default function ToolAccessGate({ toolName, toolSlug, onVerified, children }) {
  const [checkedStorage, setCheckedStorage] = useState(false);
  const [verifiedUser, setVerifiedUser] = useState(null);

  const [step, setStep] = useState("form"); // "form" | "code"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(ACCESS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.email) {
            setVerifiedUser(parsed);
            onVerified?.(parsed);
          }
        }
      } catch {
        // Ignore storage restrictions
      } finally {
        setCheckedStorage(true);
      }
    }, 0);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSendCode = async (e) => {
    e?.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setInfoMsg("");

    try {
      const res = await fetch("/api/verify-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "send",
          name,
          email,
          phone,
          tool: toolName || toolSlug || "WFZ Tool",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Could not send access code.");
      }
      setToken(data.token);
      setStep("code");
      setInfoMsg(
        `We sent a 6-digit access code to ${email.trim()}. Can't find it in your inbox? Please check your Spam or Junk folder.`
      );
    } catch (err) {
      setErrorMsg(err?.message || "Failed to send verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/verify-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify",
          email,
          code,
          token,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.verified) {
        throw new Error(data?.error || "Invalid verification code.");
      }

      const record = {
        name: data.name || name.trim(),
        email: data.email || email.trim().toLowerCase(),
        verifiedAt: Date.now(),
      };
      try {
        window.localStorage.setItem(ACCESS_STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Ignore storage error
      }
      setVerifiedUser(record);
      onVerified?.(record);
    } catch (err) {
      setErrorMsg(err?.message || "Invalid or expired code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!checkedStorage) {
    return (
      <div className="wfz-tool-card" style={{ textAlign: "center", padding: "3rem 2rem" }}>
        <p style={{ margin: 0, color: "#64748b", fontWeight: 600 }}>Loading tool access...</p>
      </div>
    );
  }

  if (verifiedUser) {
    return (
      <>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.75rem",
            background: "#f0fdf4",
            border: "1px solid #86efac",
            color: "#166534",
            padding: "0.7rem 1.1rem",
            borderRadius: "12px",
            marginBottom: "1.5rem",
            fontSize: "0.88rem",
            fontWeight: 700,
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
            <CheckCircle2 size={16} />
            Unlocked for {verifiedUser.name} ({verifiedUser.email})
          </span>
        </div>
        {children}
      </>
    );
  }

  return (
    <div
      className="wfz-tool-card"
      style={{
        maxWidth: "560px",
        margin: "0 auto",
        borderTop: "5px solid #1ea7ff",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.45rem",
          background: "rgba(29, 155, 240, 0.16)",
          color: "#38bdf8",
          border: "1px solid rgba(56, 189, 248, 0.35)",
          padding: "0.38rem 0.85rem",
          borderRadius: "999px",
          fontSize: "0.76rem",
          fontWeight: 800,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          marginBottom: "0.9rem",
        }}
      >
        <Lock size={13} />
        <span>FREE ACCESS &bull; EMAIL CODE VERIFICATION</span>
      </div>

      <h2
        style={{
          fontFamily: "var(--font-outfit), sans-serif",
          fontSize: "1.55rem",
          fontWeight: 900,
          color: "#ffffff",
          margin: "0 0 0.55rem",
        }}
      >
        {step === "form"
          ? `Unlock Your Free ${toolName}`
          : "Enter Your 6-Digit Access Code"}
      </h2>

      <p
        style={{
          fontSize: "0.94rem",
          color: "#cbd5e1",
          lineHeight: 1.6,
          margin: "0 0 1.25rem",
        }}
      >
        {step === "form"
          ? "Complete the quick online form below. We'll send a one-time access code straight to your email so you can unlock our calculators & quizzes immediately."
          : infoMsg || `Check ${email} for your 6-digit verification code and enter it below.`}
      </p>

      {step === "form" ? (
        <form
          onSubmit={handleSendCode}
          style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}
        >
          <div>
            <label style={{ display: "block", fontWeight: 700, fontSize: "0.84rem", marginBottom: "0.35rem" }}>
              First Name *
            </label>
            <input
              type="text"
              className="bp-input"
              placeholder="e.g. Sarah"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: "block", fontWeight: 700, fontSize: "0.84rem", marginBottom: "0.35rem" }}>
              Email Address *
            </label>
            <input
              type="email"
              className="bp-input"
              placeholder="Enter your email to receive the access code"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: "block", fontWeight: 700, fontSize: "0.84rem", marginBottom: "0.35rem" }}>
              WhatsApp / Mobile Number (Optional)
            </label>
            <input
              type="tel"
              className="bp-input"
              placeholder="e.g. +44 7..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          {errorMsg && (
            <p style={{ margin: 0, color: "#dc2626", fontSize: "0.86rem", fontWeight: 600 }}>
              {errorMsg}
            </p>
          )}

          <button type="submit" disabled={loading} className="bp-cta-btn" style={{ width: "100%" }}>
            <Mail size={17} />
            <span>{loading ? "Sending Access Code..." : "Send Access Code to My Email →"}</span>
          </button>
        </form>
      ) : (
        <form
          onSubmit={handleVerifyCode}
          style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}
        >
          <div>
            <label style={{ display: "block", fontWeight: 700, fontSize: "0.84rem", marginBottom: "0.35rem" }}>
              6-Digit Email Access Code *
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              className="bp-input"
              placeholder="Enter 6-digit code (e.g. 482910)"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              style={{ letterSpacing: "4px", fontWeight: 800, fontSize: "1.1rem", textAlign: "center" }}
              required
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.55rem",
              background: "#fffbeb",
              border: "1px solid #fde68a",
              color: "#92400e",
              borderRadius: "10px",
              padding: "0.7rem 0.85rem",
              fontSize: "0.84rem",
              lineHeight: 1.45,
            }}
          >
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: "2px" }} />
            <span>
              <strong>Can&apos;t see the code in your inbox?</strong> Please check your{" "}
              <strong>Spam or Junk folder</strong> (it arrives from <em>World Fitness Zone</em>).
            </span>
          </div>

          {errorMsg && (
            <p style={{ margin: 0, color: "#dc2626", fontSize: "0.86rem", fontWeight: 600 }}>
              {errorMsg}
            </p>
          )}

          <button type="submit" disabled={loading} className="bp-cta-btn" style={{ width: "100%" }}>
            <KeyRound size={17} />
            <span>{loading ? "Verifying Code..." : "Verify Code & Unlock →"}</span>
          </button>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginTop: "0.35rem",
            }}
          >
            <button
              type="button"
              onClick={handleSendCode}
              disabled={loading}
              style={{
                background: "none",
                border: "none",
                color: "#155eef",
                fontWeight: 700,
                fontSize: "0.84rem",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                padding: 0,
              }}
            >
              <RotateCcw size={13} /> Resend Code
            </button>

            <button
              type="button"
              onClick={() => {
                setStep("form");
                setCode("");
                setErrorMsg("");
              }}
              style={{
                background: "none",
                border: "none",
                color: "#64748b",
                fontWeight: 600,
                fontSize: "0.84rem",
                cursor: "pointer",
                textDecoration: "underline",
                padding: 0,
              }}
            >
              Use Different Email
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
