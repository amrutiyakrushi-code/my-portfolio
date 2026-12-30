import React from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../data/portfolio";
import { handleCardSpotlight } from "../utils/spotlight";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <motion.div
          className="section-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
        >
          <span className="section-kicker">01 · About Me</span>
          <h2 id="about-heading" className="section-title">
            Driven by logic, refined by{" "}
            <span className="serif-accent">design craft.</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
          >
            <p className="about-lead">{PROFILE.aboutLead}</p>
            <div className="about-prose">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="glass-card about-facts"
            onMouseMove={handleCardSpotlight}
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
          >
            <div className="mono" style={{ color: "var(--accent-gold)", marginBottom: "1rem" }}>
              Verified Snapshot
            </div>
            <div className="facts-grid">
              {PROFILE.quickFacts.map((fact) => (
                <div className="fact-row" key={fact.label}>
                  <span className="fact-label">{fact.label}</span>
                  <span className="fact-value">{fact.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="tagline-band"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
        >
          <span className="tagline-band-main">{PROFILE.tagline}</span>
          <span className="mono">{PROFILE.universityFull}</span>
        </motion.div>
      </div>
    </section>
  );
}
