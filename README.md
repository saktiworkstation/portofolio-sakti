# Sakti Kusuma Aji — Portfolio

Personal portfolio website for **Sakti Kusuma Aji**, Full-Stack Developer & SaaS Builder based in Solo, Jawa Tengah, Indonesia.

**Live site:** _(deploy to Vercel — see below)_

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Language | TypeScript |
| Fonts | Sora · DM Sans · JetBrains Mono (Google Fonts) |
| Deploy | Vercel |

---

## Features

- **Dark theme** — deep `#0a0a0b` background with sky-blue (`#0ea5e9`) accent
- **Mouse-following gradient** — smooth lerp radial gradient tracking cursor position
- **Subtle grid + noise overlay** — premium texture on the background
- **Framer Motion animations** — staggered hero entrance, `whileInView` scroll triggers on every section
- **Project cards** — left accent border appears on hover, per-project tag colors
- **Sticky navbar** — transparent → frosted glass on scroll, mobile hamburger menu
- **Fully responsive** — mobile-first, tested down to 375px
- **Zero-config deploy** — static export, Vercel-ready out of the box

---

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Global styles, grid-bg, noise overlay, text-gradient utilities
│   ├── layout.tsx         # Root layout — Google Fonts, metadata
│   └── page.tsx           # Single page — imports all sections
└── components/
    ├── MouseGradient.tsx  # Client component — lerp-smooth cursor radial gradient
    ├── Navbar.tsx         # Sticky nav with scroll-blur and mobile menu
    ├── Hero.tsx           # Staggered entrance animation, available badge, CTA
    ├── About.tsx          # Bio, 4-stat grid, tech stack tags
    ├── Projects.tsx       # 3 project cards with per-project accent colors
    ├── Services.tsx       # 3-column services grid with icons
    ├── Contact.tsx        # Email + GitHub contact cards
    └── Footer.tsx         # Minimal footer with open-for-work badge
```

---

## Sections

### 1 — Hero
Name, tagline, animated "Available for Projects" pulse badge, two CTA buttons (`Start a Project` → Contact, `View Work` → Projects), smooth scroll indicator.

### 2 — About
Two-column layout: bio paragraph on the left, 4 stat cards on the right (`3+ Years Building`, `10+ Projects Delivered`, `SaaS In Production`, `Full Stack Coverage`). Tech stack tag cloud below.

### 3 — Projects
Three project cards, each with hover left-accent border, tech badges, and highlight status:

| Project | Type | Stack |
|---|---|---|
| Ganesha Fitness | SaaS Platform | Next.js · Flask · PostgreSQL · AI/ML · Vercel |
| adyra.my.id | Client Website | Next.js · Tailwind CSS · Responsive Design |
| Reaping Misery | Game Project | Godot 4 · GDScript · Game Design · Narrative Systems |

### 4 — Services
Website & Web App · SaaS Development · Full-Stack Solutions — each with icon, description, and feature list.

### 5 — Contact
Email and GitHub contact cards with hover-blue effect. Availability pulse indicator.

### 6 — Footer
Minimal: logo, copyright, open-for-work badge.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# → http://localhost:3000

# Production build
npm run build

# Start production server
npm start
```

---

## Deploy to Vercel

### Option A — Vercel CLI (fastest)

```bash
npm i -g vercel
vercel
```

### Option B — GitHub Integration

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Leave all settings as default — Vercel auto-detects Next.js
5. Click **Deploy**

No environment variables required. Zero configuration needed.

---

## Customization

### Change accent color
The sky-blue accent is `#0ea5e9`. To change it, find-replace across `src/`:

```bash
# Example: switch to purple
find src -name "*.tsx" -o -name "*.css" | xargs sed -i 's/#0ea5e9/#8b5cf6/g'
find src -name "*.tsx" -o -name "*.css" | xargs sed -i 's/#0284c7/#7c3aed/g'
find src -name "*.tsx" -o -name "*.css" | xargs sed -i 's/14, 165, 233/139, 92, 246/g'
```

### Update project data
Edit the `PROJECTS` array in `src/components/Projects.tsx`.

### Update contact info
Edit `CONTACTS` in `src/components/Contact.tsx`.

### Update personal info
- Name/tagline: `src/components/Hero.tsx`
- Bio & stats: `src/components/About.tsx`
- Page metadata: `src/app/layout.tsx`

---

## Typography

| Usage | Font | Class |
|---|---|---|
| Headings, names | Sora | `font-heading` |
| Body text, paragraphs | DM Sans | `font-body` |
| Labels, tags, badges, code | JetBrains Mono | `font-mono` |

---

## Color Reference

| Token | Hex | Usage |
|---|---|---|
| Background | `#0a0a0b` | Page background |
| Surface | `#111113` | Cards, nav |
| Raised | `#0f0f11` | Card default state |
| Line | `#1a1a1f` | Borders |
| Accent | `#0ea5e9` | Sky blue — buttons, labels, icons |
| Accent dark | `#0284c7` | Hover state for buttons |
| Accent light | `#38bdf8` | Hover state for stat values |
| Text primary | `#f8f8f8` | Headings, main text |
| Text secondary | `#8b8b9a` | Body paragraphs |
| Text muted | `#4a4a5a` | Labels, placeholders |
| Pink | `#f472b6` | Client project tag |
| Purple | `#a78bfa` | Game project tag |

---

## License

MIT — free to use as a personal portfolio template.
