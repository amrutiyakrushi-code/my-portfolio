import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { JOURNEY } from "../data/portfolio";
import { handleCardSpotlight } from "../utils/spotlight";

export default function JourneySection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="journey" className="section" aria-labelledby="journey-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">04 · Journey</span>
          <h2 id="journey-heading" className="section-title">
            Step by step,{" "}
            <span className="serif-accent">in progress.</span>
          </h2>
          <p className="section-subtitle">
            An honest progression from starting Computer Science at CHARUSAT to shipping my first live web app and aiming toward full-stack engineering.
          </p>
        </motion.div>

        <div className="timeline" ref={containerRef}>
          <div className="timeline-track" aria-hidden="true">
            <motion.div className="timeline-progress" style={{ scaleY: lineScale }} />
          </div>

          {JOURNEY.map((step, index) => (
            <motion.div
              key={step.phase}
              className="timeline-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="glass-card timeline-card" onMouseMove={handleCardSpotlight}>
                <div className="timeline-head">
                  <span className="mono" style={{ color: "var(--ink-muted)" }}>
                    {step.phase}
                  </span>
                  <span className="timeline-tag">{step.tag}</span>
                </div>
                <h3 className="timeline-title">{step.title}</h3>
                <p className="timeline-desc">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
