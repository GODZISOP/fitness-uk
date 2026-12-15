"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import logoDarkBg from '../wfz-logo.png';

export default function Footer() {
  return (
    <footer className="apex-footer">
      <div className="footer-container">
        
        <div className="footer-top">
          <div className="footer-brand" data-aos="fade-up">
            <Image 
              src={logoDarkBg} 
              alt="World Fitness Zone" 
              height={85} 
              width={100} 
              style={{
                objectFit: "contain",
                height: "85px",
                width: "auto",
                marginBottom: "1rem",
                filter: "drop-shadow(0 0 1.5px rgba(255, 255, 255, 0.85)) drop-shadow(0 0 14px rgba(30, 167, 255, 0.42))",
              }} 
            />
            <p>Forging unbreakable strength and resilience since 2007. Join the elite.</p>
          </div>
          
          <div className="footer-links-grid">
            <div className="footer-col" data-aos="fade-up" data-aos-delay="100">
              <h4>BLUEPRINT &amp; TOOLS</h4>
              <ul>
                <li><Link href="/blueprint">12-Week Blueprint (£299)</Link></li>
                <li><Link href="/trainers">Global PT Directory</Link></li>
                <li><Link href="/protein-calculator-women-over-40">Over-40 Protein Calculator</Link></li>
                <li><Link href="/training-split-quiz">60s Training Split Quiz</Link></li>
                <li><Link href="/meal-plans">Meal Plans</Link></li>
              </ul>
            </div>
            
            <div className="footer-col" data-aos="fade-up" data-aos-delay="200">
              <h4>CONTACT</h4>
              <ul>
                <li><a href="mailto:worldfitnesszone@consultant.com">worldfitnesszone@consultant.com</a></li>
                <li><a href="tel:+447776899913">Phone: +44 7776899913</a></li>
                <li><a href="https://wa.me/447776899913" target="_blank" rel="noopener noreferrer">WhatsApp: +44 7776899913</a></li>
              </ul>
            </div>
            
            <div className="footer-column" data-aos="fade-up" data-aos-delay="300">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-social">
            <a href="https://www.instagram.com/w0rldfitnessz0ne" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Twitter">TW</a>
            <a href="#" aria-label="YouTube">YT</a>
          </div>
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} World Fitness Zone. Established 2007. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
