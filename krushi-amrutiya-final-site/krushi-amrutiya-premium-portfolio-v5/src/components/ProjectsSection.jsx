import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Lock } from "lucide-react";
import { PROJECTS } from "../data/portfolio";
import { handleCardSpotlight } from "../utils/spotlight";

const PROJECT_FILTERS = ["All", "Live", "Web Apps", "Concepts"];

export default function ProjectsSection({ onSelectProject }) {
  const [filter, setFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">03 · Selected Work</span>
          <h2 id="projects-heading" className="section-title">
            Projects built to{" "}
            <span className="serif-accent">learn &amp; ship.</span>
          </h2>
          <p className="section-subtitle">
            From my first live Vercel deployment to personal web apps and frontend experiments. Every entry is managed from a single central data file for effortless updates.
          </p>
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((tab) => {
            const isActive = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab)}
                className={`filter-tab ${isActive ? "is-active" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="filter-tab-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {tab}
              </button>
            );
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isFeatured = filter === "All" && project.featured && idx === 0;
              return (
                <motion.article
                  key={project.id}
                  layout
                  onMouseMove={handleCardSpotlight}
                  className={`glass-card project-card ${isFeatured ? "is-featured" : ""}`}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="project-media">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                    />
                    <div className="project-media-overlay">
                      <span
                        className={`project-status-pill ${
                          project.liveUrl ? "is-live" : ""
                        }`}
                      >
                        {project.liveUrl ? "● " : ""}
                        {project.status}
                      </span>
                      <span className="project-status-pill">{project.index}</span>
                    </div>
                  </div>

                  <div className="project-body">
                    <div>
                      <div className="project-meta-line">
                        <span className="mono">{project.subtitle}</span>
                      </div>
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-desc">{project.description}</p>
                      <div className="tech-tags" aria-label="Technologies used">
                        {project.technologies.map((tech) => (
                          <span className="tech-tag" key={tech}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="project-actions">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-gold btn-sm"
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <span className="btn-disabled-pill" title="Live deployment not yet published">
                          <Lock size={12} aria-hidden="true" />
                          <span>Not Deployed Yet</span>
                        </span>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost btn-sm"
                        >
                          <Github size={14} aria-hidden="true" />
                          <span>Source Code</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="project-details-link"
                      >
                        <span>Details</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
