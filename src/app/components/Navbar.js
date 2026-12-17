"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import logoImage from "../wfz-logo.png";
import logoDarkBg from "../wfz-logo.png";
import { ChevronDown, Snowflake, ShoppingBag } from "lucide-react";

export default function Navbar({ isScrolled: isScrolledProp, theme = "dark" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
  const [internalScrolled, setInternalScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (isScrolledProp !== undefined) return;
    const onScroll = () => setInternalScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isScrolledProp]);

  const isScrolled = isScrolledProp !== undefined ? isScrolledProp : internalScrolled;

  const isAboutPage = pathname === "/about";

  const navLinks = [
    { name: "Home", href: "/", isRoute: true, hash: "#home" },
    { name: "Services", href: "/#services", isRoute: false, hash: "#services" },
    { name: "About Us", href: "/about", isRoute: true, hash: null },
    { name: "Trainers", href: "/trainers", isRoute: true, hash: null },
    { name: "Meal Plans", href: "/meal-plans", isRoute: true, hash: null },
    {
      name: "Exercises",
      href: "/exercises/men",
      isRoute: true,
      hash: null,
      dropdown: [
        { name: "For Men", href: "/exercises/men" },
        { name: "For Women", href: "/exercises/women" }
      ]
    },
    { 
      name: "Transformations", 
      href: "/transformations", 
      isRoute: true, 
      hash: null,
      dropdown: [
        { name: "Client Transformations", href: "/transformations" },
        { name: "Coach's 20 Year Journey", href: "/transformations/20-year-journey" }
      ]
    },
    {
      name: "Programs",
      href: "/blueprint",
      isRoute: true,
      hash: null,
      dropdown: [
        { name: "Tier 4: 2-Week Egypt Camp", href: "/meal-plans#tiers" },
        { name: "12-Week Blueprint (Over 40)", href: "/blueprint" },
        { name: "13-Week Transformation", href: "/#programs" },
        { name: "Protein Calculator (Over 40)", href: "/protein-calculator-women-over-40" },
        { name: "60s Training Split Quiz", href: "/training-split-quiz" },
      ],
    },
    { name: "Contact Us", href: "/#contact", isRoute: false, hash: "#contact" },
  ];

  const handleLinkClick = (e, link) => {
    // If it has a dropdown and we are on desktop, clicking the top link shouldn't do anything special or maybe it goes to the main page.
    // In this design, clicking the top link "Transformations" could take them to the client transformations.
    if (!link.dropdown) {
      setIsOpen(false);
    }

    if (link.name === "Home") {
      if (pathname === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    // For hash links that belong to the home page
    if (link.hash && pathname === "/") {
      const targetEl = document.querySelector(link.hash);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    setIsOpen(false);
    window.open(
      "https://wa.me/447776899913?text=Hi%20Coach%20Jay%20James%2C%20I%27d%20like%20to%20get%20started%20with%20World%20Fitness%20Zone!",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const isDark = theme === "dark";

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        .nav-dropdown-container {
          position: relative;
          display: inline-block;
        }
        .nav-dropdown-container:hover .nav-dropdown-menu {
          display: block;
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }
        .nav-dropdown-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          background: #081426;
          min-width: 240px;
          box-shadow: 0 18px 42px rgba(0, 0, 0, 0.6);
          border-radius: 12px;
          padding: 0.5rem 0;
          display: none;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          z-index: 100;
          border: 1px solid rgba(56, 189, 248, 0.28);
        }
        .nav-dropdown-item {
          display: block;
          padding: 0.8rem 1.5rem;
          color: #e2e8f0;
          font-family: var(--font-secondary);
          font-size: 0.95rem;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.2s;
        }
        .nav-dropdown-item:hover {
          background: rgba(30, 167, 255, 0.14);
          color: #38bdf8;
          padding-left: 2rem;
        }
        .mobile-dropdown-menu {
          display: flex;
          flex-direction: column;
          background: rgba(11, 26, 51, 0.7);
          border-radius: 8px;
          margin-top: 0.5rem;
          overflow: hidden;
        }
        .mobile-dropdown-item {
          padding: 1rem 1.5rem;
          font-size: 1.1rem;
          color: #e2e8f0;
          text-decoration: none;
          border-left: 3px solid transparent;
        }
        .mobile-dropdown-item:hover {
          background: rgba(30, 167, 255, 0.15);
          border-left: 3px solid #1ea7ff;
        }
        .nav-logo-img {
          height: 66px;
          width: auto;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 0 12px rgba(30, 167, 255, 0.35));
        }
        @media (max-width: 767px) {
          .nav-logo-img {
            height: 48px;
          }
        }
        /* Keep all desktop nav links & CTA on one clean single line */
        .navbar .nav-link,
        .navbar .nav-cta {
          white-space: nowrap !important;
        }
        @media (min-width: 1024px) {
          .navbar .nav-links {
            gap: clamp(0.7rem, 1.05vw, 1.35rem) !important;
          }
          .navbar .nav-link {
            font-size: 0.9rem !important;
          }
          .navbar .nav-cta {
            padding: 0.65rem 1.25rem !important;
            font-size: 0.9rem !important;
            flex-shrink: 0;
          }
        }
        /* Keep navbar clean & transparent at top; sticky soft fade without heavy box on scroll */
        .navbar-christmas {
          position: fixed;
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
        .nav-brand-wrap {
          position: relative;
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
        }
        .nav-xmas-dot {
          position: absolute;
          top: 2px;
          right: -6px;
          width: 18px;
          height: 18px;
          border-radius: 999px;
          background: #c81e1e;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(200, 30, 30, 0.35);
          pointer-events: none;
        }
        .nav-merch-pill-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(8, 20, 38, 0.85);
          color: #ffffff;
          border: 1px solid rgba(56, 189, 248, 0.45);
          font-size: 0.82rem;
          font-weight: 700;
          text-decoration: none;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          white-space: nowrap;
        }
        .nav-merch-pill-link:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(30, 167, 255, 0.28);
        }
        .nav-coming-soon-badge {
          background: linear-gradient(90deg, #0284c7, #2563eb);
          color: #ffffff;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.04em;
          padding: 2px 6px;
          border-radius: 999px;
          text-transform: uppercase;
        }
      `}} />

      <motion.nav
        className={`navbar navbar-christmas ${isScrolled ? "navbar-scrolled" : ""} ${isDark ? "navbar-dark-theme" : ""}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="nav-brand">
          <Link href="/" className="nav-brand-wrap" title="World Fitness Zone">
            <Image
              src={isDark ? logoDarkBg : logoImage}
              alt="World Fitness Zone"
              className="nav-logo-img"
              height={68}
              width={68}
              style={{ objectFit: "contain", width: "auto" }}
              priority
            />
            <span className="nav-xmas-dot" aria-hidden="true">
              <Snowflake size={10} />
            </span>
          </Link>
        </div>

        <div className="nav-links">
          {navLinks.map((link, idx) => {
            let isActive = false;
            if (link.href === "/") {
              isActive = pathname === "/";
            } else if (link.isRoute) {
              isActive = pathname.startsWith(link.href);
            }

            if (link.dropdown) {
              return (
                <div key={idx} className="nav-dropdown-container">
                  <div className={`nav-link ${isActive ? "nav-link-active" : ""}`} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {link.name} <ChevronDown size={14} />
                  </div>
                  <div className="nav-dropdown-menu">
                    {link.dropdown.map((dropLink, dIdx) => (
                      <Link 
                        key={dIdx} 
                        href={dropLink.href} 
                        className="nav-dropdown-item"
                      >
                        {dropLink.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={idx}
                href={link.href}
                className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                onClick={(e) => handleLinkClick(e, link)}
              >
                {link.name}
              </Link>
            );
          })}

          <div className="nav-dropdown-container">
            <div className="nav-merch-pill-link">
              <ShoppingBag size={13} color="#38bdf8" />
              <span>Merch</span>
              <span className="nav-coming-soon-badge">Coming Soon</span>
            </div>
            <div className="nav-dropdown-menu" style={{ minWidth: "265px", padding: "0.75rem 1rem" }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "#38bdf8", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.35rem" }}>
                Launching 4 January
              </div>
              <div style={{ fontSize: "0.9rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.3rem" }}>
                Official WFZ Merch Store
              </div>
              <p style={{ fontSize: "0.8rem", color: "#cbd5e1", margin: "0 0 0.65rem", lineHeight: 1.45 }}>
                Featuring our double-sided &ldquo;IN USE&rdquo; Microfiber Gym Towel &amp; training apparel.
              </p>
              <Link href="/blueprint" className="nav-dropdown-item" style={{ padding: "0.55rem 0.75rem", background: "rgba(30, 167, 255, 0.14)", border: "1px solid rgba(56, 189, 248, 0.3)", color: "#38bdf8", borderRadius: "8px", fontWeight: 700, fontSize: "0.82rem" }}>
                Pre-Reserve Towel With Blueprint &rarr;
              </Link>
            </div>
          </div>
        </div>

        <button
          className="nav-cta"
          onClick={handleContactClick}
        >
          Contact Us &rarr;
        </button>

        <button
          className="hamburger"
          aria-label="Toggle Menu"
          onClick={() => setIsOpen(!isOpen)}
          style={{ opacity: isOpen ? 0 : 1, pointerEvents: isOpen ? "none" : "auto" }}
        >
          ☰
        </button>
      </motion.nav>

      {/* Mobile Menu Dropdown Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-nav-overlay"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div
              className="mobile-nav-header"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.5rem",
                paddingBottom: "0.85rem",
                borderBottom: "1px solid rgba(7, 26, 43, 0.08)",
              }}
            >
              <Link href="/" onClick={() => setIsOpen(false)} style={{ display: "flex", alignItems: "center" }}>
                <Image
                  src={logoImage}
                  alt="World Fitness Zone"
                  height={44}
                  width={52}
                  style={{ objectFit: "contain", height: "44px", width: "auto" }}
                />
              </Link>
              <button 
                className="mobile-close-btn" 
                onClick={() => setIsOpen(false)}
                style={{
                  width: "42px",
                  height: "42px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(30, 167, 255, 0.12)",
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                  borderRadius: "10px",
                  fontSize: "1.35rem",
                  lineHeight: 1,
                  cursor: "pointer",
                  color: "#ffffff",
                }}
                aria-label="Close Menu"
              >
                ✕
              </button>
            </div>
            <div className="mobile-nav-links">
              {navLinks.map((link, idx) => {
                if (link.dropdown) {
                  const isDropdownOpen = openMobileDropdown === link.name;
                  return (
                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                      <div 
                        className="mobile-nav-link" 
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                        onClick={() => setOpenMobileDropdown(isDropdownOpen ? null : link.name)}
                      >
                        {link.name}
                        <ChevronDown 
                          size={20} 
                          style={{ 
                            transform: isDropdownOpen ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.3s'
                          }} 
                        />
                      </div>
                      <AnimatePresence>
                        {isDropdownOpen && (
                          <motion.div 
                            className="mobile-dropdown-menu"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                          >
                            {link.dropdown.map((dropLink, dIdx) => (
                              <Link 
                                key={dIdx} 
                                href={dropLink.href} 
                                className="mobile-dropdown-item"
                                onClick={() => setIsOpen(false)}
                              >
                                {dropLink.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={idx}
                    href={link.href}
                    className="mobile-nav-link"
                    onClick={(e) => handleLinkClick(e, link)}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Link
                href="/blueprint"
                className="mobile-nav-link"
                onClick={() => setIsOpen(false)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                  <ShoppingBag size={17} /> Merch Store (Jan 4)
                </span>
                <span className="nav-coming-soon-badge">Coming Soon</span>
              </Link>
              <button
                className="mobile-nav-cta"
                onClick={handleContactClick}
              >
                Get Started Now &rarr;
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
