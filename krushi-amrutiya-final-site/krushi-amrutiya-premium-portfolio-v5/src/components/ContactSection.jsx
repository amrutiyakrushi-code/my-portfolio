import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolio";
import { handleCardSpotlight } from "../utils/spotlight";

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
};

function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter your name (2–100 characters).";
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3 || subject.length > 150) {
    errors.subject = "Please enter a clear subject (3–150 characters).";
  }
  if (message.length < 15 || message.length > 3000) {
    errors.message = "Please write at least 15 characters.";
  }
  return errors;
}

export default function ContactSection({ onNotify }) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot spam trap — must stay empty
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'success'|'error'|'warning', text }
  const [copied, setCopied] = useState(false);

  const formLoadedAtRef = useRef(Date.now());
  const submittingLockRef = useRef(false);

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (feedback?.type === "error") setFeedback(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify?.("Email address copied to clipboard.");
      setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingLockRef.current) return; // Prevent duplicate submissions

    const errors = validateForm(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFeedback({
        type: "error",
        text: "Please review the highlighted fields before sending.",
      });
      return;
    }

    submittingLockRef.current = true;
    setSubmitting(true);
    setFeedback(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          website: values.website, // honeypot
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok || !data.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        const isConfigMissing = response.status === 503 || data.code === "EMAIL_NOT_CONFIGURED";
        setFeedback({
          type: isConfigMissing ? "warning" : "error",
          text:
            data.error ||
            "Could not deliver your message right now. Please try emailing directly.",
        });
        return;
      }

      // Confirmed delivery from Resend backend
      setFeedback({
        type: "success",
        text: data.message || "Message delivered successfully! Thank you for reaching out.",
      });
      setValues({ name: "", email: "", subject: "", message: "", website: "" });
      formLoadedAtRef.current = Date.now();
      onNotify?.("Message sent successfully.");
    } catch {
      setFeedback({
        type: "error",
        text: "Network error — could not reach the mail server. Ensure the backend API is running or email me directly.",
      });
    } finally {
      setSubmitting(false);
      // Short cooldown prevents accidental double-click spam
      setTimeout(() => {
        submittingLockRef.current = false;
      }, 800);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">06 · Contact</span>
          <h2 id="contact-heading" className="section-title">
            LET&apos;S CREATE SOMETHING{" "}
            <span className="serif-accent">Great.</span>
          </h2>
          <p className="section-subtitle">
            Have an opportunity, project collaboration, or question about my work? Send a message directly through the form below — backed by a real Resend email API.
          </p>
        </motion.div>

        <div className="contact-grid">
          <div className="contact-info-panel">
            <div className="glass-card direct-email-card" onMouseMove={handleCardSpotlight}>
              <div>
                <span className="mono" style={{ color: "var(--accent-gold)" }}>
                  Direct Email
                </span>
                <strong>{PROFILE.email}</strong>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-ghost btn-sm"
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="socials-grid" aria-label="Social profiles">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] || Mail;
                if (!social.url) {
                  return (
                    <div
                      key={social.id}
                      className="glass-card social-card is-unconfigured"
                      title={social.note || "URL not yet configured"}
                    >
                      <div className="social-card-left">
                        <Icon size={17} style={{ color: "var(--ink-muted)", flexShrink: 0 }} aria-hidden="true" />
                        <div style={{ minWidth: 0 }}>
                          <div className="social-card-label">{social.label}</div>
                          <div className="social-card-handle">{social.handle}</div>
                        </div>
                      </div>
                      <span className="mono" style={{ fontSize: "0.58rem", color: "var(--ink-muted)" }}>
                        Soon
                      </span>
                    </div>
                  );
                }

                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    className="glass-card social-card"
                    onMouseMove={handleCardSpotlight}
                  >
                    <div className="social-card-left">
                      <Icon size={17} style={{ color: "var(--accent-gold)", flexShrink: 0 }} aria-hidden="true" />
                      <div style={{ minWidth: 0 }}>
                        <div className="social-card-label">{social.label}</div>
                        <div className="social-card-handle">{social.handle}</div>
                      </div>
                    </div>
                    <ArrowUpRight size={15} style={{ color: "var(--ink-muted)", flexShrink: 0 }} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <form
            className="glass-card contact-form-card"
            onMouseMove={handleCardSpotlight}
            onSubmit={handleSubmit}
            noValidate
          >
            {/* Invisible Honeypot Field for Bot Protection */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={handleChange("website")}
              />
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label className="form-label" htmlFor="contact-name">
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  className={`form-input ${fieldErrors.name ? "has-error" : ""}`}
                  value={values.name}
                  onChange={handleChange("name")}
                  aria-invalid={Boolean(fieldErrors.name)}
                  disabled={submitting}
                  required
                />
                {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="contact-email">
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={`form-input ${fieldErrors.email ? "has-error" : ""}`}
                  value={values.email}
                  onChange={handleChange("email")}
                  aria-invalid={Boolean(fieldErrors.email)}
                  disabled={submitting}
                  required
                />
                {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
              </div>

              <div className="form-field is-full">
                <label className="form-label" htmlFor="contact-subject">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Project collaboration, feedback, or hello"
                  className={`form-input ${fieldErrors.subject ? "has-error" : ""}`}
                  value={values.subject}
                  onChange={handleChange("subject")}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  disabled={submitting}
                  required
                />
                {fieldErrors.subject && <span className="field-error">{fieldErrors.subject}</span>}
              </div>

              <div className="form-field is-full">
                <div className="label-row">
                  <label className="form-label" htmlFor="contact-message">
                    Message *
                  </label>
                  <span className="char-hint">{values.message.length}/3000</span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me a little about what you're working on or how I can help..."
                  className={`form-input ${fieldErrors.message ? "has-error" : ""}`}
                  value={values.message}
                  onChange={handleChange("message")}
                  aria-invalid={Boolean(fieldErrors.message)}
                  disabled={submitting}
                  required
                />
                {fieldErrors.message && <span className="field-error">{fieldErrors.message}</span>}
              </div>
            </div>

            {feedback && (
              <div
                className={`form-feedback is-${feedback.type}`}
                role={feedback.type === "success" ? "status" : "alert"}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: "2px" }} />
                ) : (
                  <AlertCircle size={17} style={{ flexShrink: 0, marginTop: "2px" }} />
                )}
                <div>
                  <div>{feedback.text}</div>
                  {feedback.type !== "success" && (
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(values.subject || "Portfolio Inquiry")}`}
                      style={{
                        display: "inline-block",
                        marginTop: "0.45rem",
                        color: "var(--ink-primary)",
                        textDecoration: "underline",
                        fontSize: "0.82rem",
                      }}
                    >
                      Open in email client instead →
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="form-footer">
              <span className="form-security-note">
                Protected by server-side validation, honeypot &amp; rate limiting.
              </span>
              <button type="submit" className="btn btn-gold" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 size={15} className="spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
