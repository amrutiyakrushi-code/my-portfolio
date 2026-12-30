import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Download, ExternalLink, FileText, Loader2, X } from "lucide-react";
import { PROFILE } from "../data/portfolio";

/**
 * Checks whether a real `public/resume.pdf` exists before triggering Open/Download.
 * Never generates a fake resume or downloads an HTML 404 page pretending to be a PDF.
 */
export default function ResumeModal({ open, onClose }) {
  const [status, setStatus] = useState("checking"); // "checking" | "available" | "missing"

  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    setStatus("checking");

    fetch(PROFILE.resumeUrl, { method: "HEAD" })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get("content-type") || "";
        const isPdf = res.ok && contentType.toLowerCase().includes("pdf");
        setStatus(isPdf ? "available" : "missing");
      })
      .catch(() => {
        if (!cancelled) setStatus("missing");
      });

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      cancelled = true;
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            className="modal-panel"
            style={{ maxWidth: "540px" }}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-body">
              <div className="modal-top-bar">
                <span
                  className="mono"
                  style={{ color: "var(--accent-gold)", display: "inline-flex", alignItems: "center", gap: "0.45rem" }}
                >
                  <FileText size={13} aria-hidden="true" />
                  Resume / CV
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="modal-close-btn"
                  aria-label="Close resume dialog"
                >
                  <X size={16} />
                </button>
              </div>

              <h3 id="resume-modal-title" className="modal-title">
                {PROFILE.fullName}
              </h3>
              <p className="modal-text" style={{ marginTop: "0.4rem" }}>
                {PROFILE.degree} · {PROFILE.college}, {PROFILE.location}
              </p>

              <div className="resume-preview-card">
                <div className="dossier-row">
                  <span>Standing</span>
                  <strong>{PROFILE.standing}</strong>
                </div>
                <div className="dossier-row">
                  <span>Email</span>
                  <strong>{PROFILE.email}</strong>
                </div>
                <div className="dossier-row">
                  <span>GitHub</span>
                  <strong>@amrutiyakrushi-code</strong>
                </div>
              </div>

              {status === "checking" && (
                <div className="form-feedback" style={{ color: "var(--ink-secondary)", border: "1px solid var(--border-subtle)" }}>
                  <Loader2 size={15} className="spin" aria-hidden="true" />
                  <span>Checking for uploaded resume PDF...</span>
                </div>
              )}

              {status === "missing" && (
                <div className="form-feedback is-warning" role="status">
                  <AlertCircle size={17} style={{ flexShrink: 0, marginTop: "2px" }} />
                  <span>
                    No resume PDF has been uploaded yet. Drop your real PDF at{" "}
                    <code style={{ color: "var(--ink-primary)" }}>public/resume.pdf</code> to enable Open &amp; Download — no fabricated resume is generated.
                  </span>
                </div>
              )}

              <div className="modal-actions">
                {status === "available" ? (
                  <>
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-gold"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Open Resume</span>
                    </a>
                    <a
                      href={PROFILE.resumeUrl}
                      download="Krushi-Amrutiya-Resume.pdf"
                      className="btn btn-ghost"
                    >
                      <Download size={15} aria-hidden="true" />
                      <span>Download Resume</span>
                    </a>
                  </>
                ) : (
                  <button type="button" className="btn btn-ghost" disabled>
                    <Download size={15} aria-hidden="true" />
                    <span>PDF Not Uploaded Yet</span>
                  </button>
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
