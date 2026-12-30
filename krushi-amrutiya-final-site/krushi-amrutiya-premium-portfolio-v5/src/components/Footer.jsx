import React from "react";
import { ArrowUp } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "../data/portfolio";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <span className="mono" style={{ color: "var(--accent-gold)" }}>
              {PROFILE.tagline}
            </span>
            <h2 className="footer-cta" style={{ marginTop: "0.7rem" }}>
              Let&apos;s build something{" "}
              <span className="serif-accent">remarkable.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn btn-ghost btn-sm"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={14} aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>

        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.college}, {PROFILE.location}
          </div>
          <div className="footer-links">
            {NAV_ITEMS.filter((item) => item.id !== "intro").map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
