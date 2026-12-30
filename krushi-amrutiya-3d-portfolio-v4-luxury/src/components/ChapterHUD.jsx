import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpen, Copy, Github, Mail, RotateCw, Volume2, VolumeX } from "lucide-react";
import { BOOK_PAGES, CHAPTERS, PROFILE, PROJECTS } from "../data/portfolio";

export default function ChapterHUD({
  activeChapter,
  progress,
  inCards,
  onJumpChapter,
  soundOn,
  onToggleSound,
  hoveredProject,
  onSelectProject,
  bookOpen,
  onToggleBook,
  bookPageIndex,
  onNextPage,
  typeText,
  onTypeChange,
  onCopyEmail,
  onJumpCards,
}) {
  const isLightScene = !inCards && activeChapter >= 5;

  return (
    <>
      {/* Top Floating Glass Pill Navigation */}
      <header className={`hud-nav ${isLightScene || inCards ? "is-light" : ""}`}>
        <button type="button" className="hud-brand" onClick={() => onJumpChapter(0)}>
          {PROFILE.brand}
        </button>

        <nav className="hud-pills" aria-label="3D Chapters">
          {CHAPTERS.filter((c) => ["intro", "why", "studio", "loot", "book", "contact", "meet"].includes(c.id)).map((c) => {
            const idx = CHAPTERS.findIndex((item) => item.id === c.id);
            const active = !inCards && (activeChapter === idx || (c.id === "why" && activeChapter === 2));
            return (
              <button
                key={c.id}
                type="button"
                className={`hud-pill ${active ? "is-active" : ""}`}
                onClick={() => onJumpChapter(c.progress)}
              >
                {c.label}
              </button>
            );
          })}
          <button
            type="button"
            className={`hud-pill ${inCards ? "is-active" : ""}`}
            onClick={onJumpCards}
          >
            Cards
          </button>
        </nav>

        <button
          type="button"
          className="hud-sound-btn"
          onClick={onToggleSound}
          title={soundOn ? "Mute 3D audio clicks" : "Enable 3D audio clicks"}
        >
          {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>
      </header>

      {/* Scroll Progress Rail (Right side) */}
      {!inCards && (
        <div className="hud-rail" aria-hidden="true">
          <div className="hud-rail-fill" style={{ height: `${Math.round(progress * 100)}%` }} />
        </div>
      )}

      {/* Chapter Overlays (always fixed in viewport, instant mount — zero blank gaps) */}
      {!inCards && (
        <div className="hud-stage-overlay">
          {activeChapter === 0 && (
            <motion.div
              key="c-intro"
              className="hero-overlay center"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38 }}
            >
              <span className="eyebrow-light">B.TECH CSE • {PROFILE.college} • {PROFILE.location}</span>
              <h1 className="mega-title">{PROFILE.brand}</h1>
              <p className="hero-sub">{PROFILE.role} — learning, building, and shipping one project at a time.</p>
              <div className="scroll-hint mono">
                Scroll to enter 3D world <ArrowDown size={13} />
              </div>
            </motion.div>
          )}

          {activeChapter === 1 && (
            <motion.div
              key="c-why"
              className="hero-overlay top-left"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
            >
              <h2 className="chapter-display">WHY ME?</h2>
              <p className="chapter-caption">Curiosity-driven builder moving fast from fundamentals to real live web deployments.</p>
            </motion.div>
          )}

          {activeChapter === 2 && (
            <motion.div
              key="c-systems"
              className="hero-overlay center"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.38 }}
            >
              <h2 className="chapter-mid">
                I BUILD PRACTICAL<br />
                <span>DIGITAL EXPERIENCES</span><br />
                WITH CODE.
              </h2>
            </motion.div>
          )}

          {activeChapter === 3 && (
            <motion.div
              key="c-city"
              className="hero-overlay bottom-left"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="eyebrow-light">03 / FROM GUJARAT TO THE WEB</span>
              <h2 className="chapter-display-sm">Shipping live projects beyond localhost.</h2>
            </motion.div>
          )}

          {activeChapter === 4 && (
            <motion.div
              key="c-dawn"
              className="hero-overlay center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <span className="eyebrow-light">STEPPING INTO THE STUDIO</span>
              <p className="chapter-caption">Where code, curiosity, and visual craft meet.</p>
            </motion.div>
          )}

          {activeChapter === 5 && (
            <motion.div
              key="c-studio"
              className="hero-overlay top-left dark-ink"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
            >
              <h2 className="chapter-display dark-ink">COME IN.</h2>
              <p className="chapter-caption dark-ink-sub">
                Welcome to my interactive 3D desk. Keep scrolling to inspect the shelf, open the book, or type on the typewriter.
              </p>
            </motion.div>
          )}

          {activeChapter === 6 && (
            <motion.div
              key="c-loot"
              className="hud-interactive-zone"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="loot-header">
                <h2 className="chapter-display dark-ink">LOOT</h2>
                <p className="chapter-caption dark-ink-sub">
                  Hover or click any 3D artifact on the shelf (or choose below) to inspect its case study.
                </p>
              </div>
              <div className="loot-dock">
                <div className="loot-chips">
                  {PROJECTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`loot-chip ${hoveredProject?.id === p.id ? "is-hot" : ""}`}
                      onClick={() => onSelectProject(p)}
                    >
                      <span className="loot-dot" style={{ background: p.accent }} />
                      {p.title}
                      {p.liveUrl && <ArrowUpRight size={13} />}
                    </button>
                  ))}
                </div>
                {hoveredProject && (
                  <div className="loot-preview">
                    <span className="mono">{hoveredProject.status}</span>
                    <strong>{hoveredProject.title}</strong>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeChapter === 7 && (
            <motion.div
              key="c-book"
              className="hud-interactive-zone"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="loot-header">
                <h2 className="chapter-display dark-ink">JOURNEY</h2>
                <p className="chapter-caption dark-ink-sub">
                  My skills &amp; learning path printed as a 3D book. Click the cover directly or use the controls below.
                </p>
              </div>
              <div className="book-controls">
                <button type="button" className="glass-action-btn" onClick={onToggleBook}>
                  <BookOpen size={15} />
                  {bookOpen ? "Close Book" : "Open 3D Book"}
                </button>
                <button type="button" className="glass-action-btn accent" onClick={onNextPage}>
                  <RotateCw size={14} />
                  Turn Page ({bookPageIndex + 1}/{BOOK_PAGES.length})
                </button>
              </div>
            </motion.div>
          )}

          {activeChapter === 8 && (
            <motion.div
              key="c-contact"
              className="hud-interactive-zone"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="loot-header">
                <h2 className="chapter-display dark-ink">CONTACT</h2>
                <p className="chapter-caption dark-ink-sub">
                  Write me a note—the 3D typewriter prints live as you type.
                </p>
              </div>

              <div className="typewriter-dock">
                <textarea
                  rows={2}
                  value={typeText}
                  onChange={(e) => onTypeChange(e.target.value)}
                  placeholder="Type a message onto the 3D paper sheet..."
                  className="type-input"
                  maxLength={220}
                />
                <div className="type-actions">
                  <a
                    className="glass-action-btn accent"
                    href={`mailto:${PROFILE.email}?subject=Hello%20Krushi&body=${encodeURIComponent(typeText || "Hi Krushi, I loved your 3D portfolio!")}`}
                  >
                    <Mail size={14} /> Send Email
                  </a>
                  <button type="button" className="glass-action-btn" onClick={onCopyEmail}>
                    <Copy size={14} /> Copy Email
                  </button>
                  <a className="glass-action-btn" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                    <Github size={14} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {activeChapter === 9 && (
            <motion.div
              key="c-meet"
              className="hero-overlay top-left dark-ink"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
            >
              <h2 className="chapter-display dark-ink">MEET</h2>
              <p className="chapter-caption dark-ink-sub">
                Sit down for a match of ideas over coffee. Keep scrolling for the full golden-hour cards view.
              </p>
              <button
                type="button"
                className="glass-action-btn accent"
                style={{ marginTop: 14, pointerEvents: "auto" }}
                onClick={onJumpCards}
              >
                Explore Summary Cards <ArrowDown size={14} />
              </button>
            </motion.div>
          )}
        </div>
      )}
    </>
  );
}
