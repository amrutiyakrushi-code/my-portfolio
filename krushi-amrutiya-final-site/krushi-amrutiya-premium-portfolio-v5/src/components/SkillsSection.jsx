import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info } from "lucide-react";
import { SKILLS } from "../data/portfolio";
import { handleCardSpotlight } from "../utils/spotlight";

const SKILL_FILTERS = [
  { id: "all", label: "All Technologies" },
  { id: "working", label: "Working Knowledge" },
  { id: "learning", label: "Currently Learning" },
];

export default function SkillsSection() {
  const [filter, setFilter] = useState("all");

  const visibleSkills = useMemo(() => {
    if (filter === "all") return SKILLS;
    return SKILLS.filter((skill) => skill.level === filter);
  }, [filter]);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">02 · Skills &amp; Stack</span>
          <h2 id="skills-heading" className="section-title">
            Honest toolkit,{" "}
            <span className="serif-accent">growing daily.</span>
          </h2>
          <p className="section-subtitle">
            Technologies I actively work with are separated clearly from the frameworks and data tools I am currently learning — with zero inflated percentage bars.
          </p>
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="Filter skills by experience stage">
          {SKILL_FILTERS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab.id)}
                className={`filter-tab ${isActive ? "is-active" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    className="filter-tab-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => (
              <motion.article
                key={skill.name}
                layout
                onMouseMove={handleCardSpotlight}
                className="glass-card skill-card"
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="skill-card-head">
                  <span className="skill-index">{skill.code}</span>
                  <span
                    className={`skill-badge ${
                      skill.level === "working" ? "is-working" : "is-learning"
                    }`}
                  >
                    {skill.statusLabel}
                  </span>
                </div>
                <h3 className="skill-name">{skill.name}</h3>
                <span className="skill-cat">{skill.category}</span>
                <p className="skill-summary">{skill.summary}</p>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="skills-honesty-note">
          <Info size={15} aria-hidden="true" style={{ color: "var(--accent-gold)", flexShrink: 0 }} />
          <span>
            Also used in coursework and daily workflow: Vite, VS Code, and GCC / MinGW.
          </span>
        </p>
      </div>
    </section>
  );
}
