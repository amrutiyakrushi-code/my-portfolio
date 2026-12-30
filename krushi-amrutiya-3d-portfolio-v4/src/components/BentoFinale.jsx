import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Github, Mail } from "lucide-react";
import { PROFILE, SKILL_GROUPS } from "../data/portfolio";

export default function BentoFinale({ onJumpTop, onSelectProjectById }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 18, ry: x * 22 });
  };

  return (
    <div id="cards-finale" className="finale-wrap">
      {/* Warm Golden-Hour Split Skyline (Stylized SVG — zero broken image URLs) */}
      <section className="skyline-split">
        <div className="skyline-panel top">
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="skyline-svg">
            <defs>
              <linearGradient id="dawnA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5A641" />
                <stop offset="100%" stopColor="#C87439" />
              </linearGradient>
            </defs>
            <rect width="1200" height="220" fill="url(#dawnA)" />
            <circle cx="940" cy="110" r="68" fill="#FFE6A8" opacity="0.65" />
            <path d="M0 220 L0 120 L70 120 L70 95 L140 95 L140 135 L220 135 L220 75 L310 75 L310 140 L390 140 L390 105 L475 105 L475 155 L560 155 L560 85 L650 85 L650 130 L740 130 L740 110 L840 110 L840 160 L920 160 L920 98 L1010 98 L1010 142 L1110 142 L1110 88 L1200 88 L1200 220 Z" fill="#5A331C" opacity="0.58" />
          </svg>
          <span className="skyline-tag mono">GUJARAT, INDIA • GOLDEN HOUR</span>
        </div>
        <div className="skyline-panel bottom">
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="skyline-svg">
            <defs>
              <linearGradient id="dawnB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E6B26C" />
                <stop offset="100%" stopColor="#89B2CC" />
              </linearGradient>
            </defs>
            <rect width="1200" height="220" fill="url(#dawnB)" />
            <path d="M0 220 L0 145 L110 145 L110 108 L195 108 L195 155 L320 155 L320 92 L410 92 L410 145 L510 145 L510 112 L620 112 L620 162 L735 162 L735 90 L850 90 L850 138 L960 138 L960 102 L1065 102 L1065 152 L1200 152 L1200 220 Z" fill="#3C2618" opacity="0.46" />
          </svg>
          <span className="skyline-tag mono">{PROFILE.tagline}</span>
        </div>
      </section>

      {/* Bold Editorial Bento Showcase + 3D Flip Tarot Card */}
      <section className="bento-section">
        <div className="bento-container">
          <div className="bento-layout">
            {/* Left: Interactive 3D Tilt & Flip Card */}
            <div
              className="tarot-scene"
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setFlipped((f) => !f)}
              title="Click to flip card"
            >
              <div
                className={`tarot-card ${flipped ? "is-flipped" : ""}`}
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
                }}
              >
                {/* Front Face */}
                <div className="tarot-face tarot-front">
                  <div className="tarot-ornament">
                    <span className="mono gold">♠ &bull; EDITION 2026</span>
                    <div className="tarot-center">
                      <span className="tarot-spade">♠</span>
                      <h3>
                        Always<br />
                        <em className="gold">learning.</em>
                      </h3>
                      <p>Aspiring Full-Stack Developer</p>
                    </div>
                    <span className="mono gold-dim">Click to flip ↻</span>
                  </div>
                </div>

                {/* Back Face */}
                <div className="tarot-face tarot-back">
                  <div className="tarot-ornament">
                    <span className="mono gold">VERIFIED PROFILE</span>
                    <div className="tarot-stats">
                      <div><span>University</span><strong>{PROFILE.college}</strong></div>
                      <div><span>Degree</span><strong>B.Tech CSE</strong></div>
                      <div><span>Standing</span><strong>1st Yr • Sem 2</strong></div>
                      <div><span>Live Site</span><strong>Vercel ✓</strong></div>
                      <div><span>Location</span><strong>{PROFILE.location}</strong></div>
                    </div>
                    <span className="mono gold-dim">Click to return ↺</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Bold Playful Bento Grid */}
            <div className="bento-grid">
              <motion.div
                className="bento-card bento-wide bento-amber"
                whileHover={{ y: -5, rotate: -0.4 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
              >
                <span className="mono bento-kicker">MINDSET</span>
                <h2>Builder in progress</h2>
                <p>Strengthening C, Java, JavaScript, HTML/CSS, and SQL—one practical project at a time.</p>
              </motion.div>

              <motion.a
                href={PROFILE.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-card bento-crimson"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <span className="mono bento-kicker">VERIFIED MILESTONE</span>
                <h3>Krushi Trader is live.</h3>
                <span className="bento-link">Visit Vercel <ArrowUpRight size={14} /></span>
              </motion.a>

              <motion.button
                type="button"
                className="bento-card bento-indigo"
                onClick={() => onSelectProjectById("pennywise")}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <span className="mono bento-kicker">EXPLORING</span>
                <h3>PennyWise</h3>
                <p>Vite + Supabase + SQL student finance scope.</p>
              </motion.button>

              <motion.div
                className="bento-card bento-electric"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <span className="mono bento-kicker">PROJECTS</span>
                <div className="bento-giant">04</div>
                <p>Trader • PennyWise • ECHO • Shop</p>
              </motion.div>

              <motion.a
                href={`mailto:${PROFILE.email}`}
                className="bento-card bento-gold"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <span className="mono bento-kicker">CONNECT</span>
                <h3>Say hello?</h3>
                <span className="bento-link"><Mail size={14} /> Email Krushi</span>
              </motion.a>
            </div>
          </div>

          {/* Clean Categorized Skills Strip */}
          <div className="skills-strip">
            {SKILL_GROUPS.map((g) => (
              <div key={g.title} className="skills-strip-card">
                <div className="skills-strip-head">
                  <span className="loot-dot" style={{ background: g.color }} />
                  <h4>{g.title}</h4>
                  <span className="mono" style={{ opacity: 0.6 }}>{g.badge}</span>
                </div>
                <div className="skills-tags">
                  {g.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="site-footer">
        <div className="bento-container">
          <div className="footer-top">
            <div>
              <strong>{PROFILE.fullName.toUpperCase()}</strong>
              <span className="mono gold-dim" style={{ display: "block", marginTop: 4 }}>
                {PROFILE.tagline}
              </span>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="footer-pill" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                <Github size={14} /> GitHub
              </a>
              <button type="button" className="footer-pill" onClick={onJumpTop}>
                <ArrowUp size={14} /> Back to Space
              </button>
            </div>
          </div>
          <div className="footer-mega">{PROFILE.brand}</div>
          <div className="footer-bottom mono">
            <span>{PROFILE.college} • B.Tech CSE • {PROFILE.location}</span>
            <span>{PROFILE.email}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
