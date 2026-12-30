import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, BadgeCheck, Code2, Globe } from "lucide-react";
import { ACHIEVEMENT_CATEGORIES } from "../data/portfolio";
import { handleCardSpotlight } from "../utils/spotlight";

const ICON_MAP = {
  globe: Globe,
  code: Code2,
  award: Award,
  badge: BadgeCheck,
};

export default function AchievementsSection() {
  // Automatically hide empty categories — never show fabricated or placeholder achievements
  const populatedCategories = ACHIEVEMENT_CATEGORIES.filter(
    (category) => Array.isArray(category.items) && category.items.length > 0
  );

  if (populatedCategories.length === 0) return null;

  return (
    <section id="achievements" className="section" aria-labelledby="achievements-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">05 · Achievements</span>
          <h2 id="achievements-heading" className="section-title">
            Verified{" "}
            <span className="serif-accent">milestones.</span>
          </h2>
          <p className="section-subtitle">
            Only verified accomplishments are displayed here. Empty categories such as certifications stay hidden until earned and added.
          </p>
        </motion.div>

        <div className="achievements-groups">
          {populatedCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Award;
            return (
              <motion.article
                key={category.id}
                className="glass-card achievement-group"
                onMouseMove={handleCardSpotlight}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="ach-group-head">
                  <div className="ach-icon-box" aria-hidden="true">
                    <Icon size={17} />
                  </div>
                  <h3 className="ach-group-title">{category.title}</h3>
                </div>

                <div>
                  {category.items.map((item) => (
                    <div className="ach-item" key={item.title}>
                      <div className="ach-item-title">{item.title}</div>
                      <span className="ach-item-meta">{item.meta}</span>
                      <p className="ach-item-desc">{item.description}</p>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ach-item-link"
                        >
                          <span>{item.linkLabel || "Learn More"}</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
