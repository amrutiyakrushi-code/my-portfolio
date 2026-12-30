import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Check } from "lucide-react";
import { BOOK_PAGES, CHAPTERS, PROFILE, PROJECTS } from "./data/portfolio";
import ChapterHUD from "./components/ChapterHUD";
import BentoFinale from "./components/BentoFinale";
import ProjectDrawer from "./components/ProjectDrawer";
import CustomCursor from "./components/CustomCursor";
import { playKeyClick, playPageFlip, playSelectChime } from "./utils/sound";

const World3D = lazy(() => import("./components/World3D"));

function getChapterFromProgress(p) {
  let closest = 0;
  let minDist = Infinity;
  CHAPTERS.forEach((c, idx) => {
    const d = Math.abs(p - c.progress);
    if (d < minDist) {
      minDist = d;
      closest = idx;
    }
  });
  return closest;
}

export default function App() {
  const stageRef = useRef(null);
  const progressRef = useRef(0);

  const [loadPct, setLoadPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [progressUI, setProgressUI] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [inCards, setInCards] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const [hoveredProject, setHoveredProject] = useState(PROJECTS[0]);
  const [selectedProject, setSelectedProject] = useState(null);

  const [bookOpen, setBookOpen] = useState(false);
  const [bookPageIndex, setBookPageIndex] = useState(0);

  const [typeText, setTypeText] = useState("");
  const [lastKeyTick, setLastKeyTick] = useState(0);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2300);
  };

  // Cinematic Golden Preloader
  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / 900) * 100));
      setLoadPct(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setReady(true), 180);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Continuous Scroll-Driven 3D Camera Sync
  useEffect(() => {
    const onScroll = () => {
      if (!stageRef.current) return;
      const totalScrollable = Math.max(1, stageRef.current.offsetHeight - window.innerHeight);
      const y = window.scrollY - stageRef.current.offsetTop;
      const raw = Math.max(0, Math.min(1, y / totalScrollable));
      progressRef.current = raw;
      setProgressUI(raw);
      setActiveChapter(getChapterFromProgress(raw));

      const finale = document.getElementById("cards-finale");
      if (finale) {
        const rect = finale.getBoundingClientRect();
        setInCards(rect.top < window.innerHeight * 0.45);
      } else {
        setInCards(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const jumpToProgress = (p) => {
    if (!stageRef.current) return;
    const totalScrollable = Math.max(1, stageRef.current.offsetHeight - window.innerHeight);
    const targetTop = stageRef.current.offsetTop + totalScrollable * p;
    progressRef.current = p;
    setProgressUI(p);
    setActiveChapter(getChapterFromProgress(p));
    setInCards(false);
    window.scrollTo({ top: targetTop, behavior: "auto" });
    playSelectChime(soundOn);
  };

  const jumpToCards = () => {
    const el = document.getElementById("cards-finale");
    if (el) {
      setInCards(true);
      el.scrollIntoView({ behavior: "smooth" });
    }
    playSelectChime(soundOn);
  };

  const handleSelectProject = (proj) => {
    setSelectedProject(proj);
    playSelectChime(soundOn);
  };

  const handleToggleBook = () => {
    setBookOpen((prev) => !prev);
    playPageFlip(soundOn);
  };

  const handleNextPage = () => {
    setBookOpen(true);
    setBookPageIndex((i) => (i + 1) % BOOK_PAGES.length);
    playPageFlip(soundOn);
  };

  const handleTypeChange = (val) => {
    setTypeText(val);
    setLastKeyTick(Date.now());
    playKeyClick(soundOn);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />

      {/* Golden Starburst Preloader */}
      <AnimatePresence>
        {!ready && (
          <motion.div
            className="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="preloader-orb" />
            <div className="preloader-content">
              <span className="mono gold">ENTERING 3D STUDIO</span>
              <strong>{loadPct}%</strong>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Full-Viewport 3D World Stage — immune to sticky/overflow CSS bugs */}
      <div className="world-fixed-stage">
        <Suspense fallback={<div className="webgl-fallback mono">Initializing WebGL world...</div>}>
          <World3D
            progressRef={progressRef}
            onSelectProject={handleSelectProject}
            onHoverProject={(p) => setHoveredProject(p)}
            bookOpen={bookOpen}
            onToggleBook={handleToggleBook}
            bookPageIndex={bookPageIndex}
            typeText={typeText}
            lastKeyTick={lastKeyTick}
          />
        </Suspense>
      </div>

      {/* Fixed Chapter Navigation & Overlays */}
      <ChapterHUD
        activeChapter={activeChapter}
        progress={progressUI}
        inCards={inCards}
        onJumpChapter={jumpToProgress}
        soundOn={soundOn}
        onToggleSound={() => {
          const next = !soundOn;
          setSoundOn(next);
          showToast(next ? "3D audio effects enabled" : "Audio muted");
        }}
        hoveredProject={hoveredProject}
        onSelectProject={handleSelectProject}
        bookOpen={bookOpen}
        onToggleBook={handleToggleBook}
        bookPageIndex={bookPageIndex}
        onNextPage={handleNextPage}
        typeText={typeText}
        onTypeChange={handleTypeChange}
        onCopyEmail={handleCopyEmail}
        onJumpCards={jumpToCards}
      />

      {/* Empty Scroll-Length Track (pointer-events: none so 3D clicks pass straight through!) */}
      <div ref={stageRef} className="world-scroll-track" aria-hidden="true" />

      {/* Golden-Hour Split Skyline + Interactive 3D Flip Card + Bento Finale */}
      <BentoFinale
        onJumpTop={() => jumpToProgress(0)}
        onSelectProjectById={(id) => {
          const found = PROJECTS.find((p) => p.id === id);
          if (found) handleSelectProject(found);
        }}
      />

      {/* Interactive Case Study Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onToast={showToast}
      />

      {/* Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-pill"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
          >
            <Check size={14} style={{ color: "#2DD4A3" }} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
