# KRUSHI. — Luxury Dark Developer Portfolio (v5)

A completely redesigned, minimalist dark editorial developer portfolio for **Krushi Amrutiya** (First-Year B.Tech CSE student at CHARUSAT, Gujarat, India). Built on the existing **Vite + React 18 + Framer Motion + Lucide React** stack with a real **Resend serverless email API**.

## What Changed From v4
- Removed the low-poly cartoon 3D room, random geometric shapes, bright beige pill navbar, and heavy Three.js/GSAP dependencies.
- Introduced a refined **Obsidian (`#08080A`) & Champagne Gold (`#D4B47A`)** glassmorphic design system with `Space Grotesk`, italic `Cormorant Garamond`, `Inter`, and `JetBrains Mono`.
- Added every required section: Navigation, Hero, About Me, Skills (honestly split between Working Knowledge and Currently Learning), Projects (with preserved Shopping Website interactive bag demo), Journey Timeline, Achievements (auto-hides empty categories), Contact Form, Resume Modal, Custom 404 Page, and Footer.
- Added a **real Resend backend API route** (`api/contact.js`) wired to both **Vercel Serverless Functions** and a **local Vite dev-server bridge** (`vite.config.js`).

## Quick Start

```bash
npm install
cp .env.example .env.local   # Add your Resend API key
npm run dev
```

Open `http://localhost:5173`.

## Where To Add Your Personal Details
Everything lives in **`src/data/portfolio.js`**:
- **LinkedIn & Instagram URLs**: Update `url` inside `SOCIAL_LINKS`.
- **Project GitHub repo URLs & real screenshots**: Replace `/projects/*.svg` with PNG/WebP screenshots in `public/projects/` and update `image` / `githubUrl` / `liveUrl`.
- **Achievements / Certifications**: Add verified items inside `ACHIEVEMENT_CATEGORIES`. Empty arrays automatically stay hidden.
- **Resume PDF**: Drop your real PDF at `public/resume.pdf`. The Resume modal verifies it exists via `HEAD /resume.pdf` before enabling Open & Download.

## Configuring Resend Email Delivery
1. Create a free account at [resend.com](https://resend.com) and generate an API key.
2. Copy `.env.example` to `.env.local`:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   CONTACT_TO_EMAIL=amrutiyakrushi@gmail.com
   RESEND_FROM_EMAIL=Krushi Portfolio <onboarding@resend.dev>
   SEND_CONFIRMATION_EMAIL=false
   ```
3. **Important Resend test-mode note**: `onboarding@resend.dev` can only send to the email address tied to your Resend account. Once you verify a custom domain in Resend, update `RESEND_FROM_EMAIL` to your domain sender and set `SEND_CONFIRMATION_EMAIL=true` to also send confirmation emails to visitors.
4. **Never** prefix `RESEND_API_KEY` with `VITE_` — it stays strictly on the server.

## Production Build & Deploying to Vercel
```bash
npm run build
```
1. Push this folder to a GitHub repository.
2. Import the repository at [vercel.com](https://vercel.com) (Framework preset: **Vite**).
3. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `RESEND_FROM_EMAIL`, and `SEND_CONFIRMATION_EMAIL` under **Project Settings → Environment Variables**.
4. Deploy. `vercel.json` routes `/api/contact` to the serverless function and serves all other routes cleanly through React (including the custom 404 page).

## Known Unverified Items
- Production build (`npm run build`) and live Resend email delivery should be tested locally after running `npm install` and adding your `RESEND_API_KEY`.
