import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, Plus, RotateCcw, ShoppingBag, X } from "lucide-react";
import { DEMO_SHOP_ITEMS } from "../data/portfolio";

export default function ProjectModal({ project, onClose }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart([]);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-media">
              <img src={project.image} alt={project.imageAlt} />
            </div>

            <div className="modal-body">
              <div className="modal-top-bar">
                <span className="mono" style={{ color: "var(--accent-gold)" }}>
                  Project {project.index} · {project.status}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="modal-close-btn"
                  aria-label="Close project details"
                >
                  <X size={16} />
                </button>
              </div>

              <h3 id="project-modal-title" className="modal-title">
                {project.title}
              </h3>
              <p className="modal-text">{project.longDescription}</p>

              <ul className="modal-list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="tech-tags" style={{ marginTop: "1.4rem" }}>
                {project.technologies.map((tech) => (
                  <span className="tech-tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

              {/* Preserved interactive cart-state demo for Shopping Website */}
              {project.hasCartDemo && (
                <div className="cart-demo-box">
                  <div className="cart-demo-head">
                    <span
                      className="mono"
                      style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "var(--accent-gold)" }}
                    >
                      <ShoppingBag size={13} aria-hidden="true" />
                      Interactive Bag Demo ({cart.length})
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <strong style={{ fontSize: "0.86rem", color: "var(--ink-primary)" }}>
                        ₹{total.toLocaleString("en-IN")}
                      </strong>
                      {cart.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setCart([])}
                          className="btn btn-ghost btn-sm"
                          style={{ padding: "0.3rem 0.65rem", fontSize: "0.72rem" }}
                        >
                          <RotateCcw size={12} aria-hidden="true" />
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                  {DEMO_SHOP_ITEMS.map((item) => (
                    <div className="cart-demo-row" key={item.id}>
                      <div>
                        <div style={{ fontSize: "0.9rem", color: "var(--ink-primary)" }}>
                          {item.name}
                        </div>
                        <div style={{ fontSize: "0.76rem", color: "var(--ink-muted)" }}>
                          ₹{item.price.toLocaleString("en-IN")}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCart((prev) => [...prev, item])}
                        className="btn btn-ghost btn-sm"
                      >
                        <Plus size={13} aria-hidden="true" />
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="modal-actions">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>Source Code</span>
                  </a>
                )}
                <button type="button" onClick={onClose} className="btn btn-ghost" style={{ marginLeft: "auto" }}>
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
