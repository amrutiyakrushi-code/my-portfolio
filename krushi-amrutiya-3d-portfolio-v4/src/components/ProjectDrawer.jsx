import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { DEMO_SHOP_ITEMS } from "../data/portfolio";

export default function ProjectDrawer({ project, onClose, onToast }) {
  const [bag, setBag] = useState({ lamp: 0, notebook: 0, vessel: 0 });
  const bagCount = Object.values(bag).reduce((a, b) => a + b, 0);
  const bagTotal = DEMO_SHOP_ITEMS.reduce((s, item) => s + item.price * (bag[item.id] || 0), 0);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            className="drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="drawer-top">
                <span className="mono" style={{ color: project.accent }}>
                  ARTIFACT {project.index} / {project.shortLabel}
                </span>
                <button type="button" className="drawer-close" onClick={onClose}>
                  <X size={15} /> Close
                </button>
              </div>

              <h2 className="drawer-title">{project.title}</h2>
              <p className="mono" style={{ opacity: 0.68, marginBottom: 18 }}>
                {project.status}
              </p>
              <p className="drawer-body">{project.details}</p>

              <ul className="drawer-list">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="skills-tags" style={{ marginBottom: 20 }}>
                {project.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              {project.id === "shopping" && (
                <div className="drawer-cart">
                  <div className="drawer-cart-head">
                    <strong>Interactive Cart Demo</strong>
                    <span className="mono">
                      {bagCount} items • ₹{bagTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  {DEMO_SHOP_ITEMS.map((item) => (
                    <div key={item.id} className="drawer-cart-row">
                      <div>
                        <div>{item.name}</div>
                        <span className="mono" style={{ opacity: 0.6 }}>
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="loot-chip"
                        onClick={() => {
                          setBag((prev) => ({ ...prev, [item.id]: prev[item.id] + 1 }));
                          onToast?.(`Added ${item.name}`);
                        }}
                      >
                        + Add ({bag[item.id]})
                      </button>
                    </div>
                  ))}
                  {bagCount > 0 && (
                    <button
                      type="button"
                      className="mono"
                      style={{ marginTop: 10, opacity: 0.7, textDecoration: "underline" }}
                      onClick={() => setBag({ lamp: 0, notebook: 0, vessel: 0 })}
                    >
                      Reset demo bag
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="drawer-footer">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-action-btn accent"
                >
                  Visit Live Site <ArrowUpRight size={14} />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-action-btn"
              >
                <Github size={14} /> GitHub
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
