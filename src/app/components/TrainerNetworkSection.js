"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import wfzLogo from "../wfz-logo.png";
import "../trainers/trainers.css";
import {
  Globe,
  Dumbbell,
  Flame,
  Activity,
  HeartPulse,
  Check,
  MessageCircle,
  Clock,
  Lock,
  Award,
  MapPin,
  UserPlus,
  X,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
  Search,
} from "lucide-react";
import {
  CLIENT_SPECIALTY_TILES,
  TRAINERS_ROSTER,
} from "../../data/trainersDirectory";

const WHATSAPP_NUMBER = "447776899913";

const POSTER_HERO_SLIDES = [
  {
    src: "/images/trainers/poster-dumbbell.jpg",
    alt: "Coach James bicep curl with dumbbell in World Fitness Zone tank",
  },
  {
    src: "/images/trainers/poster-bg-2.jpg",
    alt: "Coach James and female athlete in World Fitness Zone apparel",
  },
];

const DIRECTORY_TABS = [
  { id: "featured", label: "Featured Trainers", shortCountKey: "featured" },
  { id: "elite", label: "Elite • Tier 4", shortCountKey: "elite" },
  { id: "experienced", label: "Experienced", shortCountKey: "experienced" },
  { id: "professional", label: "Professional", shortCountKey: "professional" },
  { id: "coming_soon", label: "Coming Soon Slots", shortCountKey: "coming_soon" },
];

function getTileIcon(iconName) {
  switch (iconName) {
    case "flame":
      return <Flame size={28} strokeWidth={2.2} />;
    case "dumbbell":
      return <Dumbbell size={28} strokeWidth={2.2} />;
    case "activity":
      return <Activity size={28} strokeWidth={2.2} />;
    case "heart":
      return <HeartPulse size={28} strokeWidth={2.2} />;
    default:
      return <Globe size={28} strokeWidth={2.2} />;
  }
}

function SkylineSilhouetteSvg() {
  return (
    <svg
      className="wfz-poster-skyline-svg"
      viewBox="0 0 1200 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,100 L0,78 L25,78 L25,52 L35,52 L35,34 L40,20 L45,34 L45,52 L55,52 L55,78 L80,78 L80,60 L110,60 L110,74 L145,74 L145,38 L155,32 L158,10 L161,32 L171,38 L171,76 L210,76 L210,48 L226,48 L226,76 L265,76 L265,64 L310,64 L310,82 L350,82 L350,55 L370,55 L370,82 L430,82 L430,68 L480,68 L480,86 L720,86 L720,66 L755,66 L755,50 L768,50 L768,26 L773,8 L778,26 L778,50 L792,50 L792,76 L830,76 L830,58 L842,40 L847,20 L852,40 L864,58 L864,76 L910,76 C925,52 945,52 960,76 C975,45 1005,45 1020,76 C1030,58 1050,58 1060,76 L1095,76 L1095,55 L1125,55 L1125,38 L1133,8 L1141,38 L1141,72 L1175,72 L1175,62 L1200,62 L1200,100 Z"
        fill="#0b3a70"
        stroke="#38bdf8"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function TrainerNetworkSection({ mode = "full" }) {
  const [selectedTab, setSelectedTab] = useState("featured");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [posterSlideIdx, setPosterSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPosterSlideIdx((prev) => (prev + 1) % POSTER_HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentHeroSlide = POSTER_HERO_SLIDES[posterSlideIdx];

  // Client Booking / Direct Enquiry Modal
  const [enquiryTrainer, setEnquiryTrainer] = useState(null);
  const [clientEnquiry, setClientEnquiry] = useState({
    name: "",
    phone: "",
    goal: "Weight Loss & Body Recomposition",
    message: "",
  });
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  // Trainer Application Modal ("Apply to Be a Listed Trainer")
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [trainerApp, setTrainerApp] = useState({
    fullName: "",
    whatsapp: "",
    category: "Professional Certified",
    targetSlotRef: "",
    experienceYears: "",
    location: "",
    specialties: "",
    bio: "",
  });
  const [appSubmitted, setAppSubmitted] = useState(false);

  const counts = useMemo(() => {
    const featuredList = TRAINERS_ROSTER.filter((t) => t.status !== "coming_soon");
    return {
      featured: featuredList.length,
      elite: featuredList.filter((t) => t.category === "elite").length,
      experienced: featuredList.filter((t) => t.category === "experienced").length,
      professional: featuredList.filter((t) => t.category === "professional").length,
      coming_soon: TRAINERS_ROSTER.filter((t) => t.status === "coming_soon").length,
      available: TRAINERS_ROSTER.filter((t) => t.status === "available").length,
    };
  }, []);

  const filteredTrainers = useMemo(() => {
    return TRAINERS_ROSTER.filter((trainer) => {
      if (selectedTab === "featured") {
        if (trainer.status === "coming_soon") return false;
      } else if (selectedTab === "coming_soon") {
        if (trainer.status !== "coming_soon") return false;
      } else {
        if (trainer.category !== selectedTab || trainer.status === "coming_soon") {
          return false;
        }
      }

      if (selectedSpecialty !== "all" && !trainer.specialties.includes(selectedSpecialty)) {
        return false;
      }
      if (onlyAvailable && trainer.status !== "available") {
        return false;
      }
      return true;
    });
  }, [selectedTab, selectedSpecialty, onlyAvailable]);

  const openTrainerApplication = (defaultCategoryLabel = "Professional Certified", slotRef = "") => {
    setAppSubmitted(false);
    setTrainerApp((prev) => ({
      ...prev,
      category: defaultCategoryLabel,
      targetSlotRef: slotRef,
    }));
    setApplyModalOpen(true);
  };

  const openClientEnquiry = (trainer) => {
    setEnquirySubmitted(false);
    setClientEnquiry({
      name: "",
      phone: "",
      goal: trainer.specialties[0] || "1-on-1 Coaching",
      message: "",
    });
    setEnquiryTrainer(trainer);
  };

  const handleClientEnquirySubmit = (e) => {
    e.preventDefault();
    setEnquirySubmitted(true);
  };

  const handleTrainerAppSubmit = (e) => {
    e.preventDefault();
    setAppSubmitted(true);
  };

  const buildClientWhatsAppUrl = (trainer, customSummary = "") => {
    const baseText =
      customSummary ||
      trainer.whatsappPrefill ||
      `Hi World Fitness Zone, I'd like to enquire about coaching with ${trainer.name} (Ref: ${trainer.refCode}).`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(baseText)}`;
  };

  const buildTrainerAppWhatsAppUrl = () => {
    const text = `Hi Coach James, I want to apply to join the Global Personal Trainer Network.\nName: ${trainerApp.fullName || "PT Applicant"}\nCategory: ${trainerApp.category}${trainerApp.targetSlotRef ? ` (Slot Ref: ${trainerApp.targetSlotRef})` : ""}\nLocation: ${trainerApp.location || "UK / Remote"}\nExperience: ${trainerApp.experienceYears || "N/A"}\nSpecialties: ${trainerApp.specialties || "Personal Training"}\nWhatsApp: ${trainerApp.whatsapp || "N/A"}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="trainer-network"
      className={`wfz-tn-section ${mode === "full" ? "wfz-tn-page-mode" : ""}`}
    >
      <div className="wfz-tn-inner">
        {/* ============================================================
            SINGLE COHESIVE POSTER HEADER & GLOBE LINEUP
            ============================================================ */}
        <div className="wfz-poster-frame">
          <div className="wfz-poster-top-band">
            <div className="wfz-poster-bg-photo">
              <div className="wfz-poster-bg-frame">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={`poster-bg-${posterSlideIdx}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: "easeInOut" }}
                    style={{ position: "absolute", inset: 0 }}
                  >
                    <Image
                      src={currentHeroSlide.src}
                      alt={currentHeroSlide.alt}
                      fill
                      sizes="(max-width: 1440px) 100vw, 1200px"
                      priority={posterSlideIdx === 0}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <div className="wfz-poster-bg-scrim" />

            <div className="wfz-poster-topbar">
              <div className="wfz-poster-brand">
                <Image
                  src={wfzLogo}
                  alt="World Fitness Zone"
                  height={64}
                  width={58}
                  className="wfz-poster-logo"
                  style={{ height: "64px", width: "auto" }}
                />
                <div className="wfz-poster-brand-text">
                  <span className="wfz-poster-brand-world">GLOBAL</span>
                  <span className="wfz-poster-brand-zone">TRAINER DIRECTORY</span>
                  <span className="wfz-poster-brand-sub">VERIFIED WORLDWIDE NETWORK</span>
                </div>
              </div>

              <div className="wfz-poster-motto">
                YOUR FITNESS.
                <span>YOUR GOALS.</span>
                <span>OUR WORLD.</span>
              </div>
            </div>

            <div className="wfz-poster-headline-block">
              <div className="wfz-poster-kicker">LOOKING FOR A</div>
              <h1 className="wfz-poster-display-cyan">PERSONAL TRAINER?</h1>
              <div className="wfz-poster-sub-white">Your search just went</div>
              <div className="wfz-poster-sub-highlight">
                <strong>WORLDWIDE!</strong>
              </div>
            </div>
          </div>

          <div className="wfz-neon-beam" />

          {/* 5 Glowing Cyan Specialty Tiles */}
          <div className="wfz-poster-tiles-band">
            <div className="wfz-poster-5tiles" role="group" aria-label="Filter trainers by specialty">
              {CLIENT_SPECIALTY_TILES.map((tile) => {
                const isSelected = selectedSpecialty === tile.filterKey;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => {
                      setSelectedSpecialty(tile.filterKey);
                      setSelectedTab("featured");
                      const gridEl = document.getElementById("wfz-directory-grid");
                      if (gridEl) {
                        gridEl.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className={`wfz-poster-tile ${isSelected ? "active" : ""}`}
                  >
                    <span className="wfz-poster-tile-icon">{getTileIcon(tile.icon)}</span>
                    <span className="wfz-poster-tile-label">{tile.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="wfz-neon-beam" />

          {/* Center Coach James & Team Lineup + Discover Checkpoints */}
          <div className="wfz-poster-middle-band">
            <div className="wfz-poster-globe-stage">
              <div className="wfz-poster-team-cutout">
                <Image
                  src="/images/trainers/poster-team-lineup-v2.jpg"
                  alt="Coach James and World Fitness Zone Personal Trainers"
                  fill
                  sizes="680px"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
            </div>

            <div className="wfz-poster-right-pitch">
              <h2 className="wfz-poster-pitch-title">
                Discover qualified and experienced <span>personal trainers</span> from around the world
              </h2>
              <p className="wfz-poster-pitch-sub">
                Find the trainer to help you achieve your fitness goals, no matter where you are.
              </p>

              <div className="wfz-poster-checks">
                {[
                  "Find a Trainer",
                  "Compare Profiles",
                  "Choose Your Trainer",
                  "Contact Directly",
                ].map((item) => (
                  <div key={item} className="wfz-poster-check-row">
                    <span className="wfz-poster-check-badge">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            FEATURED 5 TRAINER PROFILES DIRECTORY (13 TOTAL NETWORK SLOTS)
            ============================================================ */}
        <div id="wfz-directory-grid" className="wfz-tn-directory-band">
          <div className="wfz-tn-directory-container">
            <div className="wfz-tn-dir-header">
              <div>
                <h2 className="wfz-tn-dir-title">
                  Global Personal Trainer <span>Directory</span>
                </h2>
                <p className="wfz-tn-dir-subtitle">
                  All featured coaches are open for direct WhatsApp inquiries right now. Featured showcase coaches appear alongside upcoming Coming Soon roster slots.
                </p>
              </div>

              <div className="wfz-tn-slot-metrics">
                <span className="wfz-tn-metric-pill">
                  <strong>{counts.featured}</strong> Featured Profiles
                </span>
                <span className="wfz-tn-metric-pill">
                  <strong>{counts.coming_soon}</strong> Coming Soon Slots
                </span>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="wfz-tn-filter-bar">
              <div className="wfz-tn-cat-tabs" role="tablist" aria-label="Trainer Categories">
                {DIRECTORY_TABS.map((tab) => {
                  const count = counts[tab.shortCountKey] ?? 0;
                  const active = selectedTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTab(tab.id)}
                      className={`wfz-tn-cat-tab ${active ? "active" : ""}`}
                    >
                      <span>{tab.label}</span>
                      <span className="wfz-tn-cat-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="wfz-tn-filter-right">
                {selectedSpecialty !== "all" && (
                  <button
                    type="button"
                    onClick={() => setSelectedSpecialty("all")}
                    className="wfz-tn-cat-tab"
                    style={{ borderColor: "#38bdf8", color: "#38bdf8" }}
                  >
                    <SlidersHorizontal size={13} />
                    Specialty: {selectedSpecialty} ✕
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setOnlyAvailable((prev) => !prev);
                    setSelectedTab("featured");
                  }}
                  className={`wfz-tn-open-only-btn ${onlyAvailable ? "active" : ""}`}
                >
                  <span className="wfz-tn-pulse-dot" />
                  Open Now Only ({counts.available})
                </button>
              </div>
            </div>

            {/* 5 Profiles Grid */}
            {filteredTrainers.length === 0 ? (
              <div
                style={{
                  padding: "3rem 1.5rem",
                  textAlign: "center",
                  borderRadius: "20px",
                  background: "rgba(8, 20, 38, 0.75)",
                  border: "1px dashed rgba(56, 189, 248, 0.35)",
                }}
              >
                <p style={{ color: "#cbd5e1", fontSize: "1rem", marginBottom: "1rem" }}>
                  No trainer profiles match that exact filter combination right now.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTab("featured");
                    setSelectedSpecialty("all");
                    setOnlyAvailable(false);
                  }}
                  className="wfz-tn-btn-secondary"
                  style={{ width: "auto", padding: "0.65rem 1.4rem" }}
                >
                  Show Featured 5 Profiles
                </button>
              </div>
            ) : (
              <div className="wfz-tn-cards-grid">
                {filteredTrainers.map((trainer) => {
                  const isAvailable = trainer.status === "available";
                  const isBooked = trainer.status === "fully_booked";
                  const isComingSoon = trainer.status === "coming_soon";

                  return (
                    <article
                      key={trainer.id}
                      className={`wfz-tn-card ${isAvailable ? "is-available" : ""} ${
                        isComingSoon ? "is-coming-soon" : ""
                      }`}
                    >
                      <div className="wfz-tn-card-media">
                        {trainer.image ? (
                          <>
                            <Image
                              src={trainer.image}
                              alt={trainer.name}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                              className="wfz-tn-card-photo"
                            />
                            <div className="wfz-tn-card-overlay-grad" />
                          </>
                        ) : (
                          <div className="wfz-tn-placeholder-stage">
                            <div className="wfz-tn-placeholder-avatar">
                              <UserPlus size={26} />
                            </div>
                            <div className="wfz-tn-placeholder-label">Coming Soon</div>
                            <div style={{ fontSize: "0.76rem", color: "#94a3b8", maxWidth: "215px" }}>
                              Slot #{trainer.slotNumber} • Portrait &amp; credentials launching soon
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="wfz-tn-card-body">
                        <div className="wfz-tn-body-badges">
                          <span className={`wfz-tn-tier-badge ${trainer.category}`}>
                            {trainer.categoryLabel}
                          </span>

                          {isAvailable && (
                            <span className="wfz-tn-status-badge available">
                              <span className="wfz-tn-pulse-dot" /> Open For Inquiries
                            </span>
                          )}
                          {isBooked && (
                            <span className="wfz-tn-status-badge fully_booked">
                              <Lock size={11} /> Fully Booked
                            </span>
                          )}
                          {isComingSoon && (
                            <span className="wfz-tn-status-badge coming_soon">
                              <Clock size={11} /> Coming Soon
                            </span>
                          )}
                        </div>

                        <div className="wfz-tn-ref-row">
                          <span className="wfz-tn-ref-code">Ref: {trainer.refCode}</span>
                          <span className="wfz-tn-exp-text">{trainer.experience}</span>
                        </div>

                        <div>
                          <h3 className="wfz-tn-card-name">{trainer.name}</h3>
                          <div className="wfz-tn-card-title">{trainer.title}</div>
                        </div>

                        <div className="wfz-tn-card-meta">
                          <span className="wfz-tn-meta-item">
                            <Award size={13} color="#38bdf8" /> {trainer.credentialBadge}
                          </span>
                          <span className="wfz-tn-meta-item">
                            <MapPin size={13} color="#38bdf8" /> {trainer.location}
                          </span>
                        </div>

                        <p className="wfz-tn-card-bio">{trainer.bio}</p>

                        <div className="wfz-tn-tag-list">
                          {trainer.specialties.map((spec) => (
                            <span key={spec} className="wfz-tn-tag">
                              {spec}
                            </span>
                          ))}
                        </div>

                        <div className="wfz-tn-card-actions">
                          {isAvailable && (
                            <>
                              <a
                                href={buildClientWhatsAppUrl(trainer)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="wfz-tn-btn-primary"
                              >
                                <MessageCircle size={15} /> WhatsApp Inquiry ({trainer.refCode})
                              </a>
                              <button
                                type="button"
                                onClick={() => openClientEnquiry(trainer)}
                                className="wfz-tn-btn-secondary"
                              >
                                Quick Booking Enquiry
                              </button>
                            </>
                          )}

                          {isBooked && (
                            <>
                              <button type="button" disabled className="wfz-tn-btn-booked">
                                <Lock size={14} /> Currently Fully Booked
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  openClientEnquiry({
                                    ...trainer,
                                    whatsappPrefill: `Hi Coach James, ${trainer.name} (${trainer.refCode}) is marked Fully Booked. Please notify me or match me with open Tier 4 coaching.`,
                                  })
                                }
                                className="wfz-tn-btn-secondary"
                              >
                                Join Waitlist / Ask Coach James
                              </button>
                            </>
                          )}

                          {isComingSoon && (
                            <button
                              type="button"
                              onClick={() =>
                                openTrainerApplication(
                                  trainer.category === "elite"
                                    ? "Elite • Tier 4"
                                    : trainer.category === "experienced"
                                    ? "Experienced Coaches"
                                    : "Professional Certified",
                                  trainer.refCode
                                )
                              }
                              className="wfz-tn-btn-secondary"
                            >
                              Apply for Slot {trainer.refCode} <ArrowRight size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* ============================================================
            SINGLE CLEAN PT APPLICATION CTA & SKYLINE BAR (NO DUPLICATES)
            ============================================================ */}
        <div className="wfz-poster-frame">
          <div className="wfz-poster-cta-split">
            <div className="wfz-poster-cta-left">
              <div className="wfz-poster-cta-heading">
                ARE YOU A QUALIFIED PERSONAL TRAINER?
              </div>
              <div className="wfz-poster-cta-desc">
                <strong>Special Offer: FREE until 31 December</strong> — then <strong>£120/year</strong> flat rate (or <strong>£10/month</strong> installment). Get a full internet profile tailored to you with full listings and a direct WhatsApp booking button with <strong>0% commission</strong> taken by World Fitness Zone.
              </div>
              <button
                type="button"
                onClick={() => openTrainerApplication("Professional Certified", "")}
                className="wfz-poster-pill-btn"
              >
                APPLY TO BE A LISTED TRAINER <ArrowRight size={18} />
              </button>
            </div>

            <div className="wfz-poster-cta-right">
              <div className="wfz-poster-cta-right-title">WORLD FITNESS ZONE</div>
              <div className="wfz-poster-cta-right-sub">£120/YEAR • FREE UNTIL 31 DEC</div>
              <span className="wfz-tn-ref-code" style={{ marginTop: "0.35rem" }}>
                £10/MO OPTION • 0% COMMISSION • DIRECT WHATSAPP
              </span>
            </div>
          </div>

          <div className="wfz-neon-beam" />

          <div className="wfz-poster-bottom-skyline">
            <SkylineSilhouetteSvg />
            <div className="wfz-poster-domain-row">
              <Search size={26} color="#38bdf8" strokeWidth={2.5} />
              <span>www.worldfitnesszone.co.uk</span>
            </div>
            <div className="wfz-poster-network-tagline">
              TRAINERS. | CLIENTS. | ONE GLOBAL NETWORK.
            </div>
            <button
              type="button"
              onClick={() => openTrainerApplication("Professional Certified", "")}
              className="wfz-poster-join-btn"
            >
              JOIN TODAY
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================
          MODAL 1: CLIENT BOOKING ENQUIRY (FRONTEND + WHATSAPP HANDOFF)
          ============================================================ */}
      {enquiryTrainer && (
        <div
          className="wfz-tn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Trainer Booking Enquiry"
          onClick={() => setEnquiryTrainer(null)}
        >
          <div className="wfz-tn-modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <div>
                <span className="wfz-tn-ref-code">Ref: {enquiryTrainer.refCode}</span>
                <h4 style={{ fontSize: "1.35rem", fontWeight: 900, marginTop: "0.4rem" }}>
                  Enquire With {enquiryTrainer.name}
                </h4>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setEnquiryTrainer(null)}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  borderRadius: "10px",
                  color: "#fff",
                  width: "36px",
                  height: "36px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>

            {enquirySubmitted ? (
              <div style={{ padding: "1.25rem 0", textAlign: "center" }}>
                <CheckCircle2 size={46} color="#34d399" style={{ marginBottom: "0.75rem" }} />
                <h5 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: "0.5rem" }}>
                  Enquiry Prepared ({enquiryTrainer.refCode})
                </h5>
                <p style={{ color: "#cbd5e1", fontSize: "0.92rem", lineHeight: 1.55, marginBottom: "1.25rem" }}>
                  Click below to open WhatsApp directly with your pre-filled details and unique reference code so Coach James can confirm your session.
                </p>
                <a
                  href={buildClientWhatsAppUrl(
                    enquiryTrainer,
                    `Hi Coach James, I am enquiring for ${enquiryTrainer.name} (Ref: ${enquiryTrainer.refCode}).\nName: ${clientEnquiry.name}\nPhone: ${clientEnquiry.phone}\nGoal: ${clientEnquiry.goal}\nNotes: ${clientEnquiry.message || "Ready to start"}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wfz-tn-btn-primary"
                >
                  <MessageCircle size={17} /> Send Now on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleClientEnquirySubmit} style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.35rem" }}>
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    className="wfz-tn-input"
                    placeholder="e.g. Sarah Jenkins"
                    value={clientEnquiry.name}
                    onChange={(e) => setClientEnquiry({ ...clientEnquiry, name: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.35rem" }}>
                    WhatsApp / Phone *
                  </label>
                  <input
                    required
                    type="tel"
                    className="wfz-tn-input"
                    placeholder="+44 7..."
                    value={clientEnquiry.phone}
                    onChange={(e) => setClientEnquiry({ ...clientEnquiry, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.35rem" }}>
                    Primary Fitness Goal
                  </label>
                  <select
                    className="wfz-tn-select"
                    value={clientEnquiry.goal}
                    onChange={(e) => setClientEnquiry({ ...clientEnquiry, goal: e.target.value })}
                  >
                    <option value="Weight Loss & Body Recomposition">Weight Loss &amp; Body Recomposition</option>
                    <option value="Muscle Building & Hypertrophy">Muscle Building &amp; Hypertrophy</option>
                    <option value="Strength & Conditioning">Strength &amp; Conditioning</option>
                    <option value="Tier 4 Egypt Transformation Camp">Tier 4 Egypt Transformation Camp</option>
                    <option value="Wellness & Sustainable Lifestyle">Wellness &amp; Sustainable Lifestyle</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.35rem" }}>
                    Training Background &amp; Goals
                  </label>
                  <textarea
                    rows={3}
                    className="wfz-tn-textarea"
                    placeholder="Tell us your target timeline, availability, or preferred style..."
                    value={clientEnquiry.message}
                    onChange={(e) => setClientEnquiry({ ...clientEnquiry, message: e.target.value })}
                  />
                </div>
                <button type="submit" className="wfz-tn-btn-primary">
                  Prepare Direct WhatsApp Enquiry <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ============================================================
          MODAL 2: TRAINER LISTING APPLICATION (FRONTEND-ONLY, NO PAYMENT)
          ============================================================ */}
      {applyModalOpen && (
        <div
          className="wfz-tn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Apply to be a listed personal trainer"
          onClick={() => setApplyModalOpen(false)}
        >
          <div className="wfz-tn-modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <div>
                <span className="wfz-tn-ref-code">
                  {trainerApp.targetSlotRef ? `Applying for Slot: ${trainerApp.targetSlotRef}` : "Global PT Directory Application"}
                </span>
                <h4 style={{ fontSize: "1.35rem", fontWeight: 900, marginTop: "0.4rem" }}>
                  Apply to Be a Listed Trainer
                </h4>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setApplyModalOpen(false)}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  borderRadius: "10px",
                  color: "#fff",
                  width: "36px",
                  height: "36px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>

            {appSubmitted ? (
              <div style={{ padding: "1.25rem 0", textAlign: "center" }}>
                <CheckCircle2 size={46} color="#38bdf8" style={{ marginBottom: "0.75rem" }} />
                <h5 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: "0.5rem" }}>
                  Application Ready to Review
                </h5>
                <p style={{ color: "#cbd5e1", fontSize: "0.92rem", lineHeight: 1.55, marginBottom: "1.25rem" }}>
                  No payment is required upfront. Dispatch your application directly to Coach James via WhatsApp for profile slot verification and onboarding.
                </p>
                <a
                  href={buildTrainerAppWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wfz-tn-btn-primary"
                >
                  <MessageCircle size={17} /> Submit via WhatsApp to Coach James
                </a>
              </div>
            ) : (
              <form onSubmit={handleTrainerAppSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.3rem" }}>
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      className="wfz-tn-input"
                      placeholder="Your name"
                      value={trainerApp.fullName}
                      onChange={(e) => setTrainerApp({ ...trainerApp, fullName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.3rem" }}>
                      WhatsApp Number *
                    </label>
                    <input
                      required
                      type="tel"
                      className="wfz-tn-input"
                      placeholder="+44 7..."
                      value={trainerApp.whatsapp}
                      onChange={(e) => setTrainerApp({ ...trainerApp, whatsapp: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.3rem" }}>
                      Directory Category *
                    </label>
                    <select
                      className="wfz-tn-select"
                      value={trainerApp.category}
                      onChange={(e) => setTrainerApp({ ...trainerApp, category: e.target.value })}
                    >
                      <option value="Elite • Tier 4">Elite • Tier 4 (Female Specialist)</option>
                      <option value="Experienced Coaches">Experienced Coach (Non-Degree)</option>
                      <option value="Professional Certified">Professional (Certified PT)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.3rem" }}>
                      Years Coaching *
                    </label>
                    <input
                      required
                      type="text"
                      className="wfz-tn-input"
                      placeholder="e.g. 8 Years"
                      value={trainerApp.experienceYears}
                      onChange={(e) => setTrainerApp({ ...trainerApp, experienceYears: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.3rem" }}>
                      City / Country *
                    </label>
                    <input
                      required
                      type="text"
                      className="wfz-tn-input"
                      placeholder="e.g. London, UK"
                      value={trainerApp.location}
                      onChange={(e) => setTrainerApp({ ...trainerApp, location: e.target.value })}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.3rem" }}>
                      Primary Specialties *
                    </label>
                    <input
                      required
                      type="text"
                      className="wfz-tn-input"
                      placeholder="Fat Loss, Strength..."
                      value={trainerApp.specialties}
                      onChange={(e) => setTrainerApp({ ...trainerApp, specialties: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "#cbd5e1", marginBottom: "0.3rem" }}>
                    Coaching Bio &amp; Qualifications
                  </label>
                  <textarea
                    rows={3}
                    className="wfz-tn-textarea"
                    placeholder="Share your coaching philosophy, certifications (if applicable), and client results..."
                    value={trainerApp.bio}
                    onChange={(e) => setTrainerApp({ ...trainerApp, bio: e.target.value })}
                  />
                </div>

                <button type="submit" className="wfz-tn-btn-primary">
                  Review &amp; Send PT Application <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
