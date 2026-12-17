"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import ScrollHeading from "./ScrollHeading";

function StatCard({ label, value, suffix, index }) {
  return (
    <motion.div
      className="about-stat-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.15 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="stat-label">
        <span className="slash">{'///'}</span> {label}
      </div>
      <div className="stat-value">
        <motion.span
          className="stat-number"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
        >
          {value}
        </motion.span>
        <span className="stat-suffix">{suffix}</span>
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
    const stats = [
      { label: "WEEKS MAXIMUM", value: "13", suffix: "" },
      { label: "SUCCESS STORIES", value: "500", suffix: "+" },
      { label: "YEARS OF EXPERIENCE", value: "10", suffix: "+" },
    ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Left Content */}
        <motion.div
          className="about-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.div
            className="about-watermark"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          >
            ABOUT
          </motion.div>

          <ScrollHeading
            as="h2"
            className="about-title"
            once={true}
            duration={0.95}
            stagger={0.22}
          >
            {[
              "WE ARE COMMITTED",
              "TO YOUR 13-WEEK",
              <span key="transformation" className="text-action">
                TRANSFORMATION
              </span>
            ]}
          </ScrollHeading>

          <motion.p
            className="about-description"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.25, ease: "easeOut" }}
          >
            Our philosophy is simple: we don&apos;t want to keep you as a client forever. Across 13 structured weeks—Week 1 of preparation followed by 12 weeks of momentum, hard work, and mental &amp; physical discipline—we deliver real results and equip you to confidently move forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
          >
            <a href="https://wa.me/447776899913?text=Hi%20Coach%20Jay%20James%2C%20I%27d%20like%20to%20get%20started%20with%20World%20Fitness%20Zone!" target="_blank" rel="noopener noreferrer" className="about-btn">
              GET STARTED TODAY <span className="arrow">&rarr;</span>
            </a>
            <Link href="/transformations/20-year-journey" className="about-btn" style={{ background: "rgba(30, 167, 255, 0.1)", border: "1px solid rgba(56, 189, 248, 0.45)", color: "#e0f2fe" }}>
              COACH&apos;S 20 YEAR JOURNEY <span className="arrow">&rarr;</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Center Athlete Image */}
        <motion.div
          className="about-center"
          initial={{ opacity: 0, y: 35, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <div className="about-image-wrap" style={{ position: "relative", width: "100%", height: "100%", background: "transparent" }}>
            <Image
              src="/images/about-coach-runner.png"
              alt="Core Strength"
              width={798}
              height={1024}
              className="about-image"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                objectPosition: "center",
                display: "block",
                filter: "drop-shadow(0 14px 36px rgba(30, 167, 255, 0.32))",
              }}
              priority
            />
          </div>

          {/* Floating Badge */}
          <motion.div
            className="floating-badge"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            <span className="badge-text">100%</span>
            <span className="badge-sub">EFFORT</span>
          </motion.div>

          <div className="decorative-gym gym-icon-1">
            <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="rgba(7, 26, 43, 0.15)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <rect x="2" y="9" width="4" height="6" fill="rgba(7, 26, 43, 0.1)"></rect>
              <rect x="18" y="9" width="4" height="6" fill="rgba(7, 26, 43, 0.1)"></rect>
              <rect x="6" y="7" width="2" height="10" fill="rgba(7, 26, 43, 0.15)"></rect>
              <rect x="16" y="7" width="2" height="10" fill="rgba(7, 26, 43, 0.15)"></rect>
            </svg>
          </div>

          <div className="decorative-gym gym-icon-2">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="14" r="7" fill="rgba(21, 94, 239, 0.1)"></circle>
              <path d="M9 11V6a3 3 0 0 1 6 0v5"></path>
            </svg>
          </div>

          <div className="decorative-ring" />
        </motion.div>

        {/* Right Stats */}
        <div className="about-right">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              index={index}
            />
          ))}
        </div>

      </div>

      {/* Marquee Ticker */}
      <div className="about-ticker">
        <div className="ticker-track">
          {Array(4).fill(0).map((_, i) => (
            <div className="ticker-content" key={i}>
              <span>CARDIO</span>
              <span className="star">✦</span>
              <span>BENCH PRESS</span>
              <span className="star">✦</span>
              <span>DEAD LIFT</span>
              <span className="star">✦</span>
              <span>PILATES</span>
              <span className="star">✦</span>
              <span>DUMBBELL</span>
              <span className="star">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
