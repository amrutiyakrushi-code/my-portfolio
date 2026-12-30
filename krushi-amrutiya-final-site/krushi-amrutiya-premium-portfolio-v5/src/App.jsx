import React, { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import JourneySection from "./components/JourneySection";
import AchievementsSection from "./components/AchievementsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import ResumeModal from "./components/ResumeModal";
import NotFoundPage from "./components/NotFoundPage";
import Toast from "./components/Toast";

function isKnownRoute(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return clean === "/" || clean === "/index.html";
}

export default function App() {
  const [notFound, setNotFound] = useState(() => !isKnownRoute(window.location.pathname));
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const onPopState = () => setNotFound(!isKnownRoute(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    window.clearTimeout(window.__krushiToastTimer);
    window.__krushiToastTimer = window.setTimeout(() => setToastMessage(""), 2800);
  }, []);

  const handleGoHome = () => {
    window.history.pushState({}, "", "/");
    setNotFound(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle Ambient Lighting */}
      <div className="ambient-layer" aria-hidden="true">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
      </div>

      <ScrollProgress />
      <CustomCursor />

      <div className="page-shell">
        {notFound ? (
          <NotFoundPage onGoHome={handleGoHome} />
        ) : (
          <>
            <Navbar onOpenResume={() => setResumeOpen(true)} />
            <main>
              <HeroSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection onSelectProject={setSelectedProject} />
              <JourneySection />
              <AchievementsSection />
              <ContactSection onNotify={showToast} />
            </main>
            <Footer />
          </>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <Toast message={toastMessage} />
    </MotionConfig>
  );
}
