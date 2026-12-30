import { Resend } from "resend";

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_FILL_TIME_MS = 1800; // Basic bot-speed spam guard

// Lightweight per-instance rate limiter (serverless cold starts reset it;
// combine with Vercel Firewall / Upstash Redis for distributed scale).
const ipHits = new Map();

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(req) {
  const fwd = req.headers?.["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  return req.headers?.["x-real-ip"] || req.socket?.remoteAddress || "unknown";
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now - entry.start > RATE_LIMIT_WINDOW_MS) {
    ipHits.set(ip, { count: 1, start: now });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return Promise.resolve(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = "";
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("PAYLOAD_TOO_LARGE"));
        req.destroy();
        return;
      }
      raw += chunk.toString("utf8");
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, statusCode, payload) {
  if (typeof res.status === "function" && typeof res.json === "function") {
    return res.status(statusCode).json(payload);
  }
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function buildAdminEmailHtml({ name, email, subject, message, submittedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  return `
  <!doctype html>
  <html>
    <body style="margin:0;padding:32px;background:#08080A;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#F5F3EE;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#101014;border:1px solid rgba(212,180,122,0.28);border-radius:14px;overflow:hidden;">
        <tr>
          <td style="padding:26px 32px;border-bottom:1px solid rgba(255,255,255,0.08);">
            <div style="font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#D4B47A;margin-bottom:6px;">Portfolio Contact Submission</div>
            <div style="font-size:20px;font-weight:600;letter-spacing:-0.02em;color:#F5F3EE;">${safeSubject}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 32px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:22px;">
              <tr>
                <td style="padding:6px 0;font-size:12px;color:#8E8A82;width:90px;">From</td>
                <td style="padding:6px 0;font-size:14px;color:#F5F3EE;"><strong>${safeName}</strong></td>
              </tr>
              <tr>
                <td style="padding:6px 0;font-size:12px;color:#8E8A82;">Email</td>
                <td style="padding:6px 0;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#D4B47A;text-decoration:none;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding:6px 0;font-size:12px;color:#8E8A82;">Time</td>
                <td style="padding:6px 0;font-size:13px;color:#B8B4AC;">${escapeHtml(submittedAt)}</td>
              </tr>
            </table>
            <div style="padding:18px 20px;background:#09090C;border:1px solid rgba(255,255,255,0.07);border-radius:10px;font-size:14px;line-height:1.7;color:#E8E5DF;">
              ${safeMessage}
            </div>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 32px;border-top:1px solid rgba(255,255,255,0.08);font-size:11px;color:#7E7A72;">
            Reply directly to this email to respond to ${safeName}. Sent via KRUSHI. Portfolio.
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
}

function buildConfirmationEmailHtml({ name, subject }) {
  const safeName = escapeHtml(name);
  const safeSubject = escapeHtml(subject);

  return `
  <!doctype html>
  <html>
    <body style="margin:0;padding:32px;background:#08080A;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#F5F3EE;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#101014;border:1px solid rgba(212,180,122,0.28);border-radius:14px;overflow:hidden;">
        <tr>
          <td style="padding:28px 32px;">
            <div style="font-size:16px;font-weight:700;letter-spacing:0.06em;color:#F5F3EE;margin-bottom:20px;">KRUSHI<span style="color:#D4B47A;">.</span></div>
            <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.02em;color:#F5F3EE;">Thanks for reaching out, ${safeName}.</h1>
            <p style="font-size:14px;line-height:1.7;color:#B8B4AC;margin:0 0 16px;">
              Your message regarding <strong style="color:#F5F3EE;">${safeSubject}</strong> has been received. I appreciate you taking the time to connect and will get back to you as soon as I can.
            </p>
            <p style="font-size:13px;line-height:1.6;color:#7E7A72;margin:24px 0 0;border-top:1px solid rgba(255,255,255,0.08);padding-top:16px;">
              — Krushi Amrutiya<br />
              B.Tech CSE · CHARUSAT, Gujarat, India
            </p>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
}

export default async function handler(req, res) {
  // Handle CORS preflight gracefully (same-origin requests don't need it)
  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return sendJson(res, 204, {});
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return sendJson(res, 405, {
      ok: false,
      error: "Method not allowed. Please send a POST request.",
    });
  }

  // Rate limit check
  const clientIp = getClientIp(req);
  if (!checkRateLimit(clientIp)) {
    return sendJson(res, 429, {
      ok: false,
      error: "Too many messages sent recently. Please wait 15 minutes and try again.",
    });
  }

  // Parse request JSON
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err.message === "PAYLOAD_TOO_LARGE") {
      return sendJson(res, 413, { ok: false, error: "Message payload is too large." });
    }
    return sendJson(res, 400, { ok: false, error: "Invalid JSON request body." });
  }

  // Spam protection 1: Honeypot field (should always be empty)
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return sendJson(res, 400, {
      ok: false,
      error: "Submission rejected by spam filter.",
    });
  }

  // Spam protection 2: Reject instantaneous automated submissions
  if (typeof body.formLoadedAt === "number") {
    const elapsed = Date.now() - body.formLoadedAt;
    if (elapsed >= 0 && elapsed < MIN_FILL_TIME_MS) {
      return sendJson(res, 429, {
        ok: false,
        error: "Please take a moment before submitting the form.",
      });
    }
  }

  // Normalize & validate fields strictly on the server
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors = {};
  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Please enter your name (2–100 characters).";
  }
  if (!email || email.length > 160 || !EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3 || subject.length > 150) {
    fieldErrors.subject = "Please enter a subject (3–150 characters).";
  }
  if (message.length < 15 || message.length > 3000) {
    fieldErrors.message = "Please write a message (15–3000 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return sendJson(res, 400, {
      ok: false,
      error: "Please review the highlighted fields and try again.",
      fieldErrors,
    });
  }

  // Check required server environment variables (never fake delivery!)
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL || "Krushi Portfolio <onboarding@resend.dev>";
  const shouldSendConfirmation = process.env.SEND_CONFIRMATION_EMAIL === "true";

  if (!apiKey || apiKey === "re_your_api_key_here") {
    return sendJson(res, 503, {
      ok: false,
      code: "EMAIL_NOT_CONFIGURED",
      error:
        "Email delivery is not configured yet on the server. Add RESEND_API_KEY and CONTACT_TO_EMAIL in .env.local (or Vercel Environment Variables).",
    });
  }

  if (!toEmail || !EMAIL_REGEX.test(toEmail)) {
    return sendJson(res, 503, {
      ok: false,
      code: "EMAIL_NOT_CONFIGURED",
      error:
        "CONTACT_TO_EMAIL is missing or invalid in server environment variables.",
    });
  }

  const resend = new Resend(apiKey);
  const submittedAt = new Date().toUTCString();

  // Send primary email to portfolio owner
  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject} — from ${name}`,
      html: buildAdminEmailHtml({ name, email, subject, message, submittedAt }),
      text: `New message from ${name} (${email})\nSubject: ${subject}\nTime: ${submittedAt}\n\n${message}`,
    });

    if (error || !data?.id) {
      console.error("[api/contact] Resend primary send failed:", error);
      return sendJson(res, 502, {
        ok: false,
        error:
          error?.message ||
          "The email provider rejected the delivery request. Check your Resend API key and verified sender domain.",
      });
    }

    // Optional confirmation email to visitor (only when explicitly enabled)
    let confirmationSent = false;
    if (shouldSendConfirmation) {
      try {
        const confirmRes = await resend.emails.send({
          from: fromEmail,
          to: [email],
          subject: `Received: ${subject} — KRUSHI.`,
          html: buildConfirmationEmailHtml({ name, subject }),
          text: `Hi ${name},\n\nThanks for reaching out about "${subject}". Your message was received and I will reply as soon as I can.\n\n— Krushi Amrutiya\nB.Tech CSE · CHARUSAT, Gujarat, India`,
        });
        confirmationSent = Boolean(!confirmRes.error && confirmRes.data?.id);
        if (confirmRes.error) {
          console.warn("[api/contact] Confirmation email skipped:", confirmRes.error.message);
        }
      } catch (confirmErr) {
        console.warn("[api/contact] Confirmation email failed:", confirmErr?.message);
      }
    }

    return sendJson(res, 200, {
      ok: true,
      id: data.id,
      confirmationSent,
      message: confirmationSent
        ? "Message delivered successfully! A confirmation email has been sent to your inbox."
        : "Message delivered successfully! Thank you for reaching out.",
    });
  } catch (err) {
    console.error("[api/contact] Unexpected server error:", err);
    return sendJson(res, 500, {
      ok: false,
      error: "Unable to send your message right now due to a server error.",
    });
  }
}
