"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  Trophy,
  Utensils,
  CheckCircle2,
  ChevronRight,
  Play,
} from "lucide-react";
import ConsultationModal from "./ConsultationModal";
import "./home-dark-hero.css";

const HERO_BANNERS = [
  {
    src: "/images/hero-banner-couple-branded.jpg",
    alt: "Coach Jay James & Partner — World Fitness Zone",
  },
  {
    src: "/images/trainers/poster-bg-2.jpg",
    alt: "Coach Jay James & Client — World Fitness Zone",
  },
  {
    src: "/images/trainers/poster-dumbbell.jpg",
    alt: "Coach Jay James Dumbbell Coaching — World Fitness Zone",
  },
];

const HERO_STATS = [
  { icon: Calendar, value: "20+ YEARS", label: "EXPERIENCE" },
  { icon: Users, value: "500+", label: "CLIENTS HELPED" },
  { icon: Trophy, value: "13-WEEK", label: "STRUCTURED PROGRAMME" },
  { icon: Utensils, value: "PERSONALISED", label: "TRAINING & NUTRITION" },
];

const FEATURE_CARDS = [
  {
    title: "13-WEEK\nTRANSFORMATION",
    img: "/images/transformations/transformation_2014_2020.jpg",
    imgAlt: "13-Week Transformation Meal Plan and Training",
    bullets: ["Meal Plan Included", "Tailored Training"],
    href: "/blueprint",
  },
  {
    title: "FOR MEN\nTRAINING",
    img: "/images/exercises/men-chest.jpg",
    imgAlt: "Personalised Training For Men",
    badgeText: "FOR MEN",
    bullets: ["Strength & Muscle Split", "Guided Exercise Charts"],
    href: "/exercises/men",
    btnLabel: "EXPLORE MEN'S",
  },
  {
    title: "FOR WOMEN\nTRAINING",
    img: "/images/exercises/women-glutes-legs.jpg",
    imgAlt: "Personalised Training For Women",
    badgeText: "FOR WOMEN",
    bullets: ["Tone, Glutes & Mobility", "Tailored Over-40 Options"],
    href: "/exercises/women",
    btnLabel: "EXPLORE WOMEN'S",
  },
  {
    title: "CLIENT VIDEO\nLIBRARY",
    img: "/images/transformations/client_women_confidence_drop.jpg",
    imgAlt: "Real Client Transformation and Video Library",
    imgPosition: "top center",
    showPlayBadge: true,
    bullets: ["Real Client Results", "Guided Workouts & Support"],
    href: "/transformations",
  },
];

const PROGRESS_SHOTS = [
  {
    src: "/images/transformations/client_women_8month.jpg",
    alt: "8-Month Client Transformation",
  },
  {
    src: "/images/transformations/client_women_get_healthy.jpg",
    alt: "Get Motivated Get Healthy Client Transformation",
  },
  {
    src: "/images/transformations/media_1787406769402.png",
    alt: "Real Client Weight Loss Transformation",
  },
];

export default function HeroSection() {
  const [consultOpen, setConsultOpen] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const currentBanner = HERO_BANNERS[slideIdx];

  return (
    <section className="wfz-dark-shell">
      {/* ── FULL-BLEED CINEMATIC DARK HERO ── */}
      <div
        className="wfz-dark-hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="wfz-hero-bg-stage">
          <AnimatePresence mode="sync">
            <motion.div
              key={slideIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              style={{ position: "absolute", inset: 0 }}
            >
              <Image
                src={currentBanner.src}
                alt={currentBanner.alt}
                fill
                priority={slideIdx === 0}
                sizes="100vw"
                style={{
                  objectFit: "cover",
                  objectPosition: "right 24%",
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="wfz-hero-bg-mask" />

        <div className="wfz-dark-inner">
          <div className="wfz-hero-content-fg">
            <h1 className="wfz-dark-title">
              <span className="wfz-dark-title-white">NEW YEAR.</span>
              <span className="wfz-dark-title-blue">NEW MINDSET.</span>
              <span className="wfz-dark-title-white">NEW BODY.</span>
            </h1>

            <p className="wfz-dark-subtitle">
              20 YEARS OF FITNESS EXPERIENCE.<br />
              A PLAN BUILT AROUND YOU.
            </p>

            <Link href="/blueprint" className="wfz-hero-primary-btn">
              <span>START YOUR 13-WEEK TRANSFORMATION</span>
              <ChevronRight size={19} />
            </Link>

            <div className="wfz-hero-secondary-row">
              <Link href="/transformations" className="wfz-hero-link-inline">
                <span>SEE CLIENT RESULTS</span>
                <ChevronRight size={16} />
              </Link>

              <button
                type="button"
                onClick={() => setConsultOpen(true)}
                className="wfz-hero-consult-btn"
              >
                <Calendar size={15} color="#38bdf8" />
                <span>Book Free Consultation</span>
              </button>
            </div>
          </div>
        </div>

        <div className="wfz-hero-rotator-controls" aria-label="Hero background slides">
          {HERO_BANNERS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`wfz-rotator-dot ${idx === slideIdx ? "active" : ""}`}
              onClick={() => setSlideIdx(idx)}
              aria-label={`Show banner ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* ── 4-COLUMN STATS BAR ── */}
      <div className="wfz-stats-strip">
        <div className="wfz-dark-inner">
          <div className="wfz-stats-grid">
            {HERO_STATS.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <div key={idx} className="wfz-stat-cell">
                  <div className="wfz-stat-icon">
                    <IconComp size={20} />
                  </div>
                  <div>
                    <div className="wfz-stat-value">{stat.value}</div>
                    <div className="wfz-stat-label">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── 3 GLOWING FEATURE CARDS ── */}
      <div className="wfz-cards-section">
        <div className="wfz-dark-inner">
          <div className="wfz-cards-grid">
            {FEATURE_CARDS.map((card, idx) => (
              <div key={idx} className="wfz-feature-card">
                <div className="wfz-feature-card-top">
                  <h2 className="wfz-feature-card-title" style={{ whiteSpace: "pre-line" }}>
                    {card.title}
                  </h2>
                </div>

                <div className="wfz-feature-card-img-wrap">
                  <Image
                    src={card.img}
                    alt={card.imgAlt}
                    fill
                    sizes="(max-width: 768px) 94vw, 310px"
                    style={{
                      objectFit: "cover",
                      objectPosition: card.imgPosition || "center",
                    }}
                  />
                  {card.badgeText && (
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        zIndex: 3,
                        background: "rgba(4, 10, 20, 0.86)",
                        border: "1px solid rgba(56, 189, 248, 0.5)",
                        color: "#38bdf8",
                        fontSize: "0.68rem",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        padding: "0.26rem 0.65rem",
                        borderRadius: "999px",
                      }}
                    >
                      {card.badgeText}
                    </span>
                  )}
                  {card.showPlayBadge && (
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        zIndex: 3,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        background: "rgba(4, 10, 20, 0.86)",
                        border: "1px solid rgba(56, 189, 248, 0.5)",
                        color: "#ffffff",
                        fontSize: "0.68rem",
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        padding: "0.28rem 0.65rem",
                        borderRadius: "999px",
                      }}
                    >
                      <Play size={11} fill="#38bdf8" color="#38bdf8" /> CLIENT VIDEOS
                    </span>
                  )}
                  <div className="wfz-feature-card-img-fade" style={{ pointerEvents: "none" }} />
                </div>

                <div className="wfz-feature-card-body">
                  <ul className="wfz-feature-checks">
                    {card.bullets.map((b, bIdx) => (
                      <li key={bIdx}>
                        <CheckCircle2 size={16} color="#1ea7ff" style={{ flexShrink: 0 }} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={card.href} className="wfz-card-btn">
                    <span>{card.btnLabel || "LEARN MORE"}</span>
                    <ChevronRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── REAL PEOPLE. REAL PROGRESS. ── */}
      <div className="wfz-progress-strip">
        <div className="wfz-dark-inner">
          <div className="wfz-progress-heading-wrap">
            <div className="wfz-progress-line" />
            <h2 className="wfz-progress-heading">
              <span style={{ color: "#ffffff" }}>REAL PEOPLE. </span>
              <span style={{ color: "#1ea7ff" }}>REAL PROGRESS.</span>
            </h2>
            <div className="wfz-progress-line right" />
          </div>

          <div className="wfz-progress-grid">
            {PROGRESS_SHOTS.map((shot, idx) => (
              <Link
                key={idx}
                href="/transformations"
                className="wfz-progress-photo-card"
                aria-label={shot.alt}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 300px"
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                />
              </Link>
            ))}

            <div className="wfz-progress-copy-card">
              <p style={{ margin: "0 0 0.85rem", fontSize: "0.94rem", color: "#cbd5e1", lineHeight: 1.6 }}>
                Results vary from person to person, but with the right plan, dedication and support —{" "}
                <strong style={{ color: "#1ea7ff" }}>transformation is possible.</strong>
              </p>
              <Link href="/transformations" className="wfz-hero-link-inline">
                <span>View All Client Transformations</span>
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── YOUR NEXT CHAPTER STARTS HERE BANNER ── */}
      <div className="wfz-next-chapter-banner">
        <div className="wfz-dark-inner">
          <div className="wfz-next-chapter-grid">
            <div className="wfz-next-chapter-sunburst" aria-hidden="true">
              <div className="wfz-sunburst-core" />
              <Trophy size={44} color="#e0f2fe" style={{ position: "relative", zIndex: 2 }} />
            </div>

            <div className="wfz-next-chapter-heading-wrap">
              <h2 className="wfz-next-chapter-title">
                <span style={{ display: "block", color: "#ffffff" }}>YOUR NEXT CHAPTER</span>
                <span style={{ display: "block", color: "#1ea7ff" }}>STARTS HERE</span>
              </h2>
              <div className="wfz-next-chapter-swoosh" aria-hidden="true" />
            </div>

            <div className="wfz-next-chapter-cta-col">
              <Link href="/blueprint" className="wfz-hero-primary-btn wfz-next-chapter-btn">
                <span>JOIN WORLD FITNESS ZONE</span>
                <ChevronRight size={19} />
              </Link>
              <span className="wfz-next-chapter-url">www.worldfitnesszone.co.uk</span>
            </div>
          </div>
        </div>
      </div>

      <ConsultationModal isOpen={consultOpen} onClose={() => setConsultOpen(false)} />
    </section>
  );
}
