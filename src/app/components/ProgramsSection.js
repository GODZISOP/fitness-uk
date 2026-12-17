"use client";
import React from 'react';
import Link from 'next/link';

export default function ProgramsSection() {
  const plans = [
    {
      title: "13-WEEK TRANSFORMATION",
      badgeText: "FLAGSHIP • INSTALLMENTS AVAILABLE",
      price: "£1,500",
      period: " / 13 Weeks",
      subtitle: "Week 1 Preparation + 12 Weeks of Momentum & Discipline (Installments every 4 weeks / monthly)",
      features: [
        "Week 1: Preparation, Baseline Testing & Metabolic Reset",
        "Weeks 2–13: 12 Weeks of Momentum, Hard Work & Mental/Physical Discipline",
        "Customized Nutrition & Meal Plans (Western or Desi options)",
        "Direct 1-on-1 Support, Accountability & Weekly Form Reviews",
        "Flexible Installments Available (Bank Transfer or PayPal)",
        'Includes FREE Official WFZ "IN USE" Gym Towel (£25 value)'
      ],
      cardClass: "program-card-yellow",
      btnClass: "btn-navy",
      isPopular: true,
      ctaHref: "https://wa.me/447776899913?text=Hi%20Coach%20Jay%20James%2C%20I%27d%20like%20to%20enquire%20about%20the%2013-Week%20Transformation%20(%C2%A31%2C500)%20and%20installment%20options!",
      ctaLabel: "Enquire 13-Week Plan (£1,500) →",
    },
    {
      title: "TIER 1 • ONLINE & MEAL",
      badgeText: "ESSENTIAL ACCOUNTABILITY",
      price: "£200",
      period: " / Plan",
      subtitle: "Guided Meal Plan & Online Gym Video Support",
      features: [
        "Direct custom meal plan to cover you — reviewed every month",
        "1-on-1 online video call whilst at the gym",
        "24-hour direct WhatsApp coaching support",
        "Pay via Bank Transfer or PayPal (installments available)"
      ],
      cardClass: "program-card-blue",
      btnClass: "btn-navy",
      isPopular: false,
      ctaHref: "https://wa.me/447776899913?text=Hi%20Coach%20Jay%20James%2C%20I%27d%20like%20to%20book%20Tier%201%20(%C2%A3200)%20Guided%20Meal%20%26%20Online%20Support!",
      ctaLabel: "Book Tier 1 (£200) →",
    },
    {
      title: "TIER 2 • HYBRID COACHING",
      badgeText: "IN-PERSON + NUTRITION",
      price: "£300",
      period: " (+ extra for products)",
      subtitle: "3x Weekly 1-on-1 Owner Coaching + Custom Meal Plan",
      features: [
        "Everything in Tier 1 (monthly reviewed meal plan, gym video call & 24h support)",
        "1-on-1 gym training with the owner of World Fitness Zone (3x/week @ any gym)",
        "Extra cost applies for additional supplements & extra products",
        "Pay via Bank Transfer or PayPal (installments available)"
      ],
      cardClass: "program-card-blue",
      btnClass: "btn-navy",
      isPopular: false,
      ctaHref: "https://wa.me/447776899913?text=Hi%20Coach%20Jay%20James%2C%20I%27d%20like%20to%20book%20Tier%202%20(%C2%A3300)%20Hybrid%20In-Person%20%2B%20Nutrition!",
      ctaLabel: "Book Tier 2 (£300) →",
    },
    {
      title: "TIER 3 • COMPLETE VIP RESET",
      badgeText: "UNLIMITED 1-ON-1 COACHING",
      price: "£500",
      period: " / VIP Tier",
      subtitle: "Full Eating Habit Reset, Unlimited Training & Custom Cards",
      features: [
        "Everything in Tier 1 & Tier 2 (monthly meal reviews & 24h direct support)",
        "Unlimited 1-on-1 gym training with the owner @ any gym you choose",
        "Personalized training & custom exercise cards tailored to your goal",
        'FREE Official WFZ "IN USE" gym towel included (£25 value)'
      ],
      cardClass: "program-card-yellow",
      btnClass: "btn-navy",
      isPopular: true,
      ctaHref: "https://wa.me/447776899913?text=Hi%20Coach%20Jay%20James%2C%20I%27d%20like%20to%20book%20Tier%203%20(%C2%A3500)%20Complete%20VIP%20Reset!",
      ctaLabel: "Book Tier 3 (£500) →",
    },
    {
      title: "TIER 4 • EGYPT CAMP",
      badgeText: "2-WEEK ALL-INCLUSIVE VIP",
      price: "£2,500",
      period: " Jan–May | £3,500 May–Dec",
      subtitle: "Flights, VIP Accommodation, Full 1-to-1 Training, Meals & Water",
      features: [
        "January to May: £2,500  |  May to December: £3,500",
        "Return flights & VIP accommodation in sunny Egypt included",
        "Full 1-to-1 personal training (backed by 20+ years of experience)",
        "Meals for training + clean water included daily",
        "On-site top-tier protein supplements & full CCTV gym security"
      ],
      cardClass: "program-card-yellow",
      btnClass: "btn-navy",
      isPopular: true,
      ctaHref: "https://wa.me/447776899913?text=Hi%20Coach%20Jay%20James%2C%20I%27m%20ready%20to%20apply%20for%20Tier%204%20%E2%80%94%20Egypt%20Transformation%20Camp%20(%C2%A32%2C500%20Jan%E2%80%93May%20%2F%20%C2%A33%2C500%20May%E2%80%93Dec)!",
      ctaLabel: "Apply for Tier 4 (£2,500 / £3,500) →",
    }
  ];

  const addons = [
    {
      tag: "NUTRITION",
      title: "Custom Meal Plans",
      price: "£75",
      desc: "Tailored Western or Desi macro & calorie meal plan built around your schedule and fat-loss or muscle-gain goal."
    },
    {
      tag: "PROGRAMMING",
      title: "Custom Exercise Cards",
      price: "£45",
      desc: "Personalized gym training split & printable exercise cards with sets, reps, and progression targets."
    },
    {
      tag: "FORM & TECHNIQUE",
      title: "Exercise Technique Videos",
      price: "£35",
      desc: "Full access to Coach Jay James's guided exercise demonstration & form-correction video library."
    },
    {
      tag: "OFFICIAL MERCH",
      title: 'WFZ "IN USE" Gym Towel',
      price: "£25",
      desc: "FREE for eligible transformation & Tier 3+ clients, or £25 (+ postage & packaging) for standalone orders."
    }
  ];

  return (
    <section className="programs-section" id="programs">
      <div className="programs-container">
        <div className="programs-header" data-aos="fade-up">
          <h2 className="programs-title">Price List, Coaching Tiers &amp; Trainer Directory</h2>
          <p className="programs-subtitle">
            Transparent pricing for every stage of your transformation. Flexible installments available (every 4 weeks / 1–4 weeks or monthly) via Bank Transfer or PayPal.
          </p>
        </div>

        <div className="programs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem', margin: '0 auto', maxWidth: '1240px' }}>
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`program-card ${plan.cardClass}`}
              data-aos="fade-up"
              style={{ width: '100%' }}
            >
              {plan.isPopular && <div className="popular-badge">{plan.badgeText}</div>}
              
              <div className="program-card-header">
                <span className="plan-badge-tag">{plan.title}</span>
                <div className="program-price">
                  <span className="price">{plan.price}</span>
                  <span className="period">{plan.period}</span>
                </div>
                <p className="plan-subtitle">{plan.subtitle}</p>
              </div>
              
              <ul className="program-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <span className="feature-check-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <a
                href={plan.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`program-btn ${plan.btnClass}`}
                style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}
              >
                {plan.ctaLabel}
              </a>
            </div>
          ))}
        </div>

        {/* Add-ons: Meal Plans, Exercise Cards, Videos & £25 Merch */}
        <div className="wfz-addons-grid" data-aos="fade-up">
          {addons.map((item, idx) => (
            <div key={idx} className="wfz-addon-card">
              <div className="wfz-addon-top">
                <span className="wfz-addon-tag">{item.tag}</span>
                <span className="wfz-addon-price">{item.price}</span>
              </div>
              <h3 className="wfz-addon-title">{item.title}</h3>
              <p className="wfz-addon-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Personal Trainer Directory Special Offer Banner */}
        <div className="wfz-pt-offer-card" data-aos="fade-up">
          <div className="wfz-pt-offer-left">
            <span className="wfz-pt-offer-pill">SPECIAL OFFER • FREE UNTIL 31 DECEMBER</span>
            <h3 className="wfz-pt-offer-title">Personal Trainer International Directory</h3>
            <p className="wfz-pt-offer-sub">
              <strong>£120 / year</strong> flat rate (or <strong>£10 / month</strong> installment option) after 31 December. Join free before 31 December!
            </p>
            <ul className="wfz-pt-offer-list">
              <li>Full internet profile tailored to each trainer with full listings</li>
              <li>Direct WhatsApp button so clients book you directly</li>
              <li><strong>0% Commission</strong> — no commissions taken by World Fitness Zone</li>
            </ul>
          </div>
          <div className="wfz-pt-offer-right">
            <div className="wfz-pt-offer-price-box">
              <span className="wfz-pt-offer-free">FREE UNTIL 31 DEC</span>
              <div className="wfz-pt-offer-amount">£120<span>/year</span></div>
              <div className="wfz-pt-offer-monthly">or £10/month installment</div>
            </div>
            <div className="wfz-pt-offer-actions">
              <Link href="/trainers" className="program-btn btn-navy" style={{ textDecoration: 'none', textAlign: 'center' }}>
                Explore Trainer Directory →
              </Link>
              <a
                href="https://wa.me/447776899913?text=Hi%20Coach%20Jay%20James%2C%20I%27d%20like%20to%20list%20my%20profile%20on%20the%20Personal%20Trainer%20Directory%20(Free%20until%2031%20Dec%20%2F%20%C2%A3120%20per%20year)!"
                target="_blank"
                rel="noopener noreferrer"
                className="wfz-pt-offer-wa-btn"
              >
                Claim Free Listing via WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Payment Methods & Installments Strip */}
        <div className="wfz-payment-strip" data-aos="fade-up">
          <div>
            <strong>Installments Available:</strong> Spread your plan across every 4 weeks (1–4 weeks) or monthly installments.
          </div>
          <div>
            <strong>Accepted Payments:</strong> Bank Transfer &amp; PayPal
          </div>
        </div>

        {/* Promo Videos Showcase (Short & Long Promo Videos) */}
        <div className="wfz-promo-videos-wrap" data-aos="fade-up">
          <div className="wfz-promo-videos-head">
            <h3>Official Promo &amp; Journey Videos</h3>
            <p>Watch Coach Jay James in action — short gym promo &amp; full 20-year transformation reel.</p>
          </div>
          <div className="wfz-promo-videos-grid">
            <div className="wfz-promo-video-card">
              <video controls preload="metadata" playsInline className="wfz-promo-video-el">
                <source src="/videos/wfz-official-promo.mp4" type="video/mp4" />
              </video>
              <div className="wfz-promo-video-cap">World Fitness Zone • Official Promo</div>
            </div>
            <div className="wfz-promo-video-card">
              <video controls preload="metadata" playsInline className="wfz-promo-video-el">
                <source src="/w0rldfitnessz0ne_20231214_1.mp4" type="video/mp4" />
              </video>
              <div className="wfz-promo-video-cap">Coach Jay James • World Fitness Zone Promo</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
