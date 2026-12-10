"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, X, ShoppingBag, ArrowRight, ChevronUp } from "lucide-react";

function getUpcomingJan4Timestamp() {
  const now = new Date();
  const year = now.getFullYear();
  let target = new Date(year, 0, 4, 0, 0, 0, 0); // Jan 4, 00:00:00 local time
  if (now.getTime() >= target.getTime()) {
    target = new Date(year + 1, 0, 4, 0, 0, 0, 0);
  }
  return target.getTime();
}

function computeRemaining(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, finished: diff === 0 };
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

export default function MerchLaunchWidget() {
  const pathname = usePathname();
  const [isDismissed, setIsDismissed] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);

  const isExcluded = pathname?.startsWith("/admin");

  useEffect(() => {
    if (isExcluded) return;
    const targetMs = getUpcomingJan4Timestamp();

    const initTimer = setTimeout(() => {
      setTimeLeft(computeRemaining(targetMs));
    }, 0);

    const interval = setInterval(() => {
      setTimeLeft(computeRemaining(targetMs));
    }, 1000);

    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
    };
  }, [isExcluded]);

  if (isExcluded || isDismissed || !timeLeft) return null;

  return (
    <>
      <style>{`
        .wfz-merch-widget {
          position: fixed;
          left: 16px;
          bottom: 16px;
          z-index: 9000;
          width: 288px;
          background: linear-gradient(155deg, #040a14 0%, #0b2447 100%);
          color: #ffffff;
          border: 1px solid rgba(56, 189, 248, 0.4);
          border-radius: 16px;
          padding: 12px;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
          animation: wfzMerchSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
          font-family: var(--font-inter), sans-serif;
        }
        @keyframes wfzMerchSlideIn {
          from { opacity: 0; transform: translateY(16px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .wfz-merch-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: rgba(30, 167, 255, 0.14);
          border: 1px solid rgba(56, 189, 248, 0.45);
          color: #38bdf8;
          padding: 3px 9px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .wfz-merch-close {
          position: absolute;
          top: 9px;
          right: 9px;
          width: 24px;
          height: 24px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.08);
          color: #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .wfz-merch-close:hover {
          background: rgba(255, 255, 255, 0.22);
          color: #ffffff;
        }
        .wfz-timer-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 5px;
          margin: 8px 0 10px;
        }
        .wfz-timer-box {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 8px;
          padding: 5px 3px;
          text-align: center;
        }
        .wfz-timer-num {
          display: block;
          font-family: var(--font-outfit), sans-serif;
          font-size: 0.98rem;
          font-weight: 900;
          color: #38bdf8;
          line-height: 1.1;
        }
        .wfz-timer-lbl {
          display: block;
          font-size: 8.5px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: #94a3b8;
          text-transform: uppercase;
          margin-top: 2px;
        }
        .wfz-product-row {
          display: flex;
          align-items: center;
          gap: 9px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 7px;
        }
        .wfz-product-thumb {
          position: relative;
          width: 54px;
          height: 54px;
          border-radius: 8px;
          overflow: hidden;
          flex-shrink: 0;
          background: #091320;
        }
        .wfz-coming-badge {
          display: inline-block;
          background: linear-gradient(90deg, #0284c7, #2563eb);
          color: #ffffff;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.06em;
          padding: 2px 6px;
          border-radius: 999px;
          text-transform: uppercase;
          margin-bottom: 2px;
        }
        .wfz-merch-mobile-bar {
          display: none;
        }
        @media (max-width: 639px) {
          .wfz-merch-widget.is-collapsed-mobile {
            display: none;
          }
          .wfz-merch-widget.is-expanded-mobile {
            left: 10px;
            bottom: 72px;
            width: min(280px, calc(100vw - 20px));
            padding: 11px;
          }
          .wfz-merch-mobile-bar {
            position: fixed;
            left: 10px;
            bottom: 14px;
            z-index: 9000;
            max-width: calc(100vw - 92px);
            display: flex;
            align-items: center;
            gap: 8px;
            background: linear-gradient(135deg, #040a14 0%, #0b2447 100%);
            color: #ffffff;
            border: 1px solid rgba(56, 189, 248, 0.45);
            border-radius: 999px;
            padding: 5px 8px 5px 5px;
            box-shadow: 0 10px 26px rgba(7, 26, 43, 0.38);
            animation: wfzMerchSlideIn 0.35s ease both;
            font-family: var(--font-inter), sans-serif;
          }
        }
      `}</style>

      {/* Mobile Compact 1-Line Pill (default on phones so hero stays 100% clear) */}
      {!mobileExpanded && (
        <div
          className="wfz-merch-mobile-bar"
          role="region"
          aria-label="WFZ Merch Store Launch Timer"
        >
          <button
            type="button"
            onClick={() => setMobileExpanded(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              background: "none",
              border: "none",
              color: "#ffffff",
              padding: 0,
              cursor: "pointer",
              textAlign: "left",
              minWidth: 0,
            }}
          >
            <span
              style={{
                position: "relative",
                width: "30px",
                height: "30px",
                borderRadius: "999px",
                overflow: "hidden",
                flexShrink: 0,
                border: "1px solid #38bdf8",
              }}
            >
              <Image
                src="/images/wfz-in-use-towel.jpg"
                alt="WFZ Towel"
                fill
                sizes="30px"
                style={{ objectFit: "cover" }}
              />
            </span>
            <span style={{ minWidth: 0 }}>
              <span
                style={{
                  display: "block",
                  fontSize: "10px",
                  fontWeight: 800,
                  color: "#38bdf8",
                  lineHeight: 1.1,
                  letterSpacing: "0.04em",
                }}
              >
                MERCH JAN 4 &bull; COMING SOON
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#f8fafc",
                  lineHeight: 1.2,
                }}
              >
                {pad2(timeLeft.days)}d {pad2(timeLeft.hours)}h {pad2(timeLeft.minutes)}m {pad2(timeLeft.seconds)}s
              </span>
            </span>
            <ChevronUp size={14} color="#38bdf8" style={{ flexShrink: 0 }} />
          </button>
          <button
            type="button"
            onClick={() => setIsDismissed(true)}
            aria-label="Close launch bar"
            style={{
              width: "22px",
              height: "22px",
              borderRadius: "999px",
              border: "none",
              background: "rgba(255,255,255,0.12)",
              color: "#cbd5e1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <X size={12} />
          </button>
        </div>
      )}

      {/* Full Side Card (always on desktop; only when tapped open on mobile) */}
      <aside
        className={`wfz-merch-widget ${
          mobileExpanded ? "is-expanded-mobile" : "is-collapsed-mobile"
        }`}
        aria-label="WFZ Merchandise Store Launch Countdown"
      >
        <button
          type="button"
          className="wfz-merch-close"
          onClick={() => {
            if (mobileExpanded) {
              setMobileExpanded(false);
            } else {
              setIsDismissed(true);
            }
          }}
          aria-label="Hide launch timer"
          title="Close (reappears on refresh)"
        >
          <X size={14} />
        </button>

        <div className="wfz-merch-pill">
          <Clock size={12} />
          <span>MERCH LAUNCHING JAN 4</span>
        </div>

        <div
          style={{
            marginTop: "6px",
            fontFamily: "var(--font-outfit), sans-serif",
            fontSize: "0.9rem",
            fontWeight: 800,
            lineHeight: 1.25,
            paddingRight: "22px",
          }}
        >
          Official WFZ Store Drops Soon
        </div>

        <div className="wfz-timer-grid">
          <div className="wfz-timer-box">
            <span className="wfz-timer-num">{pad2(timeLeft.days)}</span>
            <span className="wfz-timer-lbl">Days</span>
          </div>
          <div className="wfz-timer-box">
            <span className="wfz-timer-num">{pad2(timeLeft.hours)}</span>
            <span className="wfz-timer-lbl">Hrs</span>
          </div>
          <div className="wfz-timer-box">
            <span className="wfz-timer-num">{pad2(timeLeft.minutes)}</span>
            <span className="wfz-timer-lbl">Min</span>
          </div>
          <div className="wfz-timer-box">
            <span className="wfz-timer-num">{pad2(timeLeft.seconds)}</span>
            <span className="wfz-timer-lbl">Sec</span>
          </div>
        </div>

        <div className="wfz-product-row">
          <div className="wfz-product-thumb">
            <Image
              src="/images/wfz-in-use-towel.jpg"
              alt='Official WFZ "IN USE" Microfiber Gym Towel'
              fill
              sizes="54px"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <span className="wfz-coming-badge">Coming Soon</span>
            <div
              style={{
                fontSize: "0.8rem",
                fontWeight: 800,
                color: "#ffffff",
                lineHeight: 1.25,
              }}
            >
              WFZ &ldquo;IN USE&rdquo; Gym Towel
            </div>
            <div style={{ fontSize: "0.7rem", color: "#cbd5e1", marginTop: "2px" }}>
              Double-sided microfiber &bull; UK Drop
            </div>
          </div>
        </div>

        <Link
          href="/blueprint"
          style={{
            marginTop: "9px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "5px",
            background: "rgba(21, 94, 239, 0.92)",
            color: "#ffffff",
            fontSize: "0.76rem",
            fontWeight: 700,
            padding: "7px 10px",
            borderRadius: "9px",
            textDecoration: "none",
          }}
        >
          <ShoppingBag size={13} />
          <span>Pre-Reserve With Blueprint</span>
          <ArrowRight size={13} />
        </Link>
      </aside>
    </>
  );
}
