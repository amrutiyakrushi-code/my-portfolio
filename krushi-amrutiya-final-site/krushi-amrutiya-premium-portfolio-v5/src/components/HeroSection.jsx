import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { handleCardSpotlight } from "../utils/spotlight";

const lineReveal = {
  hidden: { y: "108%", opacity: 0 },
  visible: (i) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 0.85, delay: 0.08 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroSection() {
  return (
    <section id="intro" className="hero" aria-label="Introduction">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="container hero-layout">
        <div>
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="status-pulse" aria-hidden="true" />
            <span className="mono" style={{ color: "var(--ink-secondary)" }}>
              {PROFILE.college} · B.Tech CSE · {PROFILE.location}
            </span>
          </motion.div>

          <h1 className="hero-heading">
            <span className="hero-line">
              <motion.span custom={0} variants={lineReveal} initial="hidden" animate="visible" style={{ display: "block" }}>
                CRAFTING
              </motion.span>
            </span>
            <span className="hero-line">
              <motion.span custom={1} variants={lineReveal} initial="hidden" animate="visible" style={{ display: "block" }}>
                DIGITAL
              </motion.span>
            </span>
            <span className="hero-line">
              <motion.span
                custom={2}
                variants={lineReveal}
                initial="hidden"
                animate="visible"
                className="serif-accent"
                style={{ display: "block" }}
              >
                Experiences.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {PROFILE.heroIntro}
          </motion.p>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <a href="#projects" className="btn btn-gold">
              <span>View My Work</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={15} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </motion.div>
        </div>

        {/* Sleek Editorial Developer Dossier Card */}
        <motion.aside
          className="glass-card hero-dossier"
          onMouseMove={handleCardSpotlight}
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Developer profile summary"
        >
          <div className="dossier-top">
            <span className="mono" style={{ color: "var(--accent-gold)" }}>
              Developer Dossier
            </span>
            <span className="mono" style={{ color: "var(--ink-muted)" }}>
              Vol. 05
            </span>
          </div>

          <div className="dossier-monogram">
            <div className="dossier-monogram-glyph" aria-hidden="true">
              {PROFILE.monogram}
              <span>.</span>
            </div>
            <div className="dossier-monogram-meta">
              <strong>{PROFILE.fullName}</strong>
              <span className="mono" style={{ color: "var(--ink-muted)", fontSize: "0.66rem" }}>
                {PROFILE.standing}
              </span>
            </div>
          </div>

          <div className="dossier-rows">
            <div className="dossier-row">
              <span>Institution</span>
              <strong>{PROFILE.college}</strong>
            </div>
            <div className="dossier-row">
              <span>Core Focus</span>
              <strong>Web &amp; Full-Stack</strong>
            </div>
            <div className="dossier-row">
              <span>Live Deploy</span>
              <a
                href="https://krushi-trader-7o6y.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--accent-gold-soft)", display: "inline-flex", alignItems: "center", gap: "0.25rem" }}
              >
                <span>Krushi Trader</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
            <div className="dossier-row">
              <span>Status</span>
              <strong style={{ color: "var(--accent-emerald)" }}>Building &amp; Learning</strong>
            </div>
          </div>
        </motion.aside>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
        <span className="mono" style={{ fontSize: "0.62rem" }}>Scroll</span>
        <motion.span
          className="scroll-line"
          animate={{ scaleY: [0.35, 1, 0.35], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <ArrowDown size={13} aria-hidden="true" />
      </a>
    </section>
  );
}
