import React from "react";
import { ArrowLeft } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export default function NotFoundPage({ onGoHome }) {
  return (
    <main className="notfound-page">
      <div>
        <div className="mono" style={{ color: "var(--ink-muted)", marginBottom: "0.75rem" }}>
          {PROFILE.brand} · Page Not Found
        </div>
        <div className="notfound-code" aria-hidden="true">404</div>
        <h1 className="section-title" style={{ marginTop: "1rem" }}>
          This route doesn&apos;t exist.
        </h1>
        <p
          className="section-subtitle"
          style={{ marginInline: "auto", marginTop: "0.85rem", marginBottom: "2rem" }}
        >
          The page you are looking for may have moved or the URL was mistyped.
        </p>
        <button type="button" onClick={onGoHome} className="btn btn-gold">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </main>
  );
}
