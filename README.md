<div align="center">
  
![Harsh Kumar - Digital Architect](https://static.moxtcontent.com/public/resource/ai/gen/0ff77b49-63ad-4fba-b56d-1bf7264f89b2.svg)

### `// INTERACTIVE, EDITORIAL-BRUTALIST ENGINEERING PORTFOLIO //`

<br>

![Next.js](https://img.shields.io/badge/NEXT.JS-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TYPESCRIPT-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Framer Motion](https://img.shields.io/badge/FRAMER_MOTION-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![CSS3](https://img.shields.io/badge/VANILLA_CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)

<br>
<br>

[![Live Demo](https://img.shields.io/badge/⬢%20VIEW%20LIVE%20DEMO-F5F3EC?style=for-the-badge&logoColor=black&color=F5F3EC&labelColor=1A1A1A)](https://harsh-kumar-blush.vercel.app/)
&nbsp;&nbsp;&nbsp;
[![Report Bug](https://img.shields.io/badge/🐛%20REPORT%20BUG-1A1A1A?style=for-the-badge)](https://github.com/Harshkumar2306/My-Portfolio/issues)
&nbsp;&nbsp;&nbsp;
[![Request Feature](https://img.shields.io/badge/✨%20REQUEST%20FEATURE-1A1A1A?style=for-the-badge)](https://github.com/Harshkumar2306/My-Portfolio/issues)

<br>
</div>

---

## ✦ The Vision

Designed as an editorial presentation rather than an infinite-scroll landing page. This portfolio uses a **fixed-height horizontal slider architecture** paired with **12 deep-dive engineering case studies**, custom blueprint visuals, and architecture diagrams.

## ✦ Key Features

### 🖥️ Slide & Gesture Navigation
- **Presentation-Style Sections:** Five full-viewport sections (`Origin`, `Archives`, `Stack`, `Timeline`, `Contact`) animated with directional Framer Motion transitions.
- **Input Support:** Navigate via `ArrowLeft` / `ArrowRight`, number keys `1–5`, side nav pod, touch swipe left/right, or horizontal two-finger trackpad swipe (vertical scrolling stays strictly inside scrollable sections).
- **Deep Linking:** Supports query parameters (e.g., `?section=1`) to link directly to any section.

### 📐 Engineering Case Studies (`/projects/[slug]`)
- **Minimal Archive Grid, Deep Case Studies:** Clean 2-column project cards on the main slider link into full technical dossiers for all 12 repositories.
- **Rich Visuals:** Each project page features a custom SVG system blueprint, 4-column telemetry strip, zoomable Mermaid architecture diagram, quantitative breakdown bars, engineering pillars, copyable code spotlight, API/CLI surface, and repository file map.

### 📱 Responsive Editorial System
- **Vanilla CSS Design System:** Built without Tailwind using fluid CSS variables and `clamp()` typography inside `src/app/globals.css`.
- **Adaptive Layout:** Desktop presentation lock transitions smoothly into vertical scroll on smaller mobile viewports using `100dvh`.

---

## ✦ Technology Stack

- **Framework:** Next.js 16 (App Router, SSG for all project pages)
- **Language:** TypeScript 5
- **UI & Motion:** React 19, Framer Motion, React Icons
- **Diagrams & Maps:** Mermaid 11, React Simple Maps / d3-geo
- **Styling:** Vanilla CSS (CSS Variables, Flexbox, CSS Grid)
- **Deployment:** Vercel


<div align="center">
  <br>
  Engineered by <b>Harsh Kumar</b>
</div>

## Recruiter experience

- A printable résumé at `/resume` uses only the public portfolio information; review the wording and replace it with your preferred résumé when ready.
- The archive can be filtered by discipline or searched by technology. Section URLs are shareable, and project pages have canonical URLs and a sitemap.
- The contact form preserves drafts and supports an explicit mail-app or copy fallback. To enable direct email delivery, configure `RESEND_API_KEY` (server-only) and `CONTACT_FROM` (a verified Resend sender) in Vercel. Apply a deployment-level rate limit to `/api/contact` before enabling delivery. Never put provider credentials in a `NEXT_PUBLIC_*` variable. No email provider is required for the fallback.
