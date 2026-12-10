"use client";
import React from 'react';

export default function ProgramsSection() {
  const plans = [
    {
      title: "13-WEEK TRANSFORMATION",
      badgeText: "MOST POPULAR",
      price: "Enquire",
      period: " Now",
      subtitle: "Week 1 Preparation + 12 Weeks of Momentum & Discipline",
      features: [
        "Week 1: Preparation, Baseline Testing & Metabolic Reset",
        "Weeks 2–13: 12 Weeks of Momentum, Hard Work & Mental/Physical Discipline",
        "Customized Nutrition & Meal Plans",
        "Direct 1-on-1 Support & Accountability",
        "Weekly Form & Progress Reviews"
      ],
      cardClass: "program-card-yellow",
      btnClass: "btn-navy",
      isPopular: true,
      ctaHref: "https://wa.me/447776899913?text=Hi%20Coach%20James%2C%20I%27d%20like%20to%20enquire%20about%20the%2013-Week%20Transformation%20Program!",
      ctaLabel: "Contact Us",
      delay: 0,
    },
    {
      title: "TIER 4 • EGYPT CAMP",
      badgeText: "2-WEEK VIP CAMP",
      price: "Apply",
      period: " For Tier 4",
      subtitle: "All-Inclusive 2-Week Sunny Egypt Transformation — Zero Distractions. Pure Discipline.",
      features: [
        "Return flights included",
        "VIP accommodation in sunny Egypt",
        "Unlimited gym access & 1-on-1 personal training (backed by 20 years of experience, knowledge & wisdom)",
        "Custom meal plan tailored to your goals",
        "On-site top-tier protein supplements & full CCTV gym security"
      ],
      cardClass: "program-card-yellow",
      btnClass: "btn-navy",
      isPopular: true,
      ctaHref: "https://wa.me/447776899913?text=Hi%20Coach%20James%2C%20I%27m%20ready%20to%20commit%20and%20apply%20for%20Tier%204%20%E2%80%94%20the%20All-Inclusive%202-Week%20Egypt%20Transformation%20Camp!",
      ctaLabel: "Apply for Tier 4 →",
      delay: 100,
    }
  ];

  return (
    <section className="programs-section" id="programs">
      <div className="programs-container">
        <div className="programs-header" data-aos="fade-up">
          <h2 className="programs-title">Your 13-Week Journey &amp; Tier 4 Egypt Camp</h2>
          <p className="programs-subtitle">Brick by brick, World Fitness Zone is leveling up—now stocking top-tier protein supplements on the gym floor with full CCTV security. Choose our 13-week transformation or unlock Tier 4: an exclusive all-inclusive 2-week transformation camp in sunny Egypt.</p>
        </div>

        <div className="programs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem', margin: '0 auto', maxWidth: '1080px' }}>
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

      </div>
    </section>
  );
}
