# Project Log - Radiant Automation v2.0

---

### 2026-08-12 - Added hello@radiant.digital to Report Email Recipients
**Action:** Added the shared inbox to the team copy list for all assessment-report and contact-form mail.

**Files:**
- `outputs/radiant-chat-api/.env` — `MAIL_CC` now: lam.huynh@, alek.nedelkovski@, vinod.mourya@, hello@radiant.digital (backup written as `.env.bak.<timestamp>`)
- `outputs/radiant-chat-api/utils/mailer.js` — same address added to the hardcoded `TEAM_CC` fallback
- `outputs/radiant-chat-api/.env.example` — documented `MAIL_CC` with the full list

**Effect:** hello@ is BCC'd on the lead-facing report email and CC'd on internal lead notifications + contact-form submissions.
**Status:** ✅ SUCCESS (restart the `radiant-chat-api` server to load the new .env)

---

### 2026-06-24 - Assessment Megamenu, Lead-Gate Redesign, 6-Stage Model, Email CC, Nav & Hero Updates
**Action:** Multiple UX, content, and backend changes across the `ai-landing-v1` app and `radiant-chat-api`.

**Assessment megamenu (Navbar) — later removed:**
- Split into LEFT (title/desc/links) + RIGHT (stacked tiles); rebalanced widths; polished tiles (time pill, hover lift, kicker badge).
- Cleaned copy: badge "Free Assessments" → "Assessments", removed "Ask us" link and per-tile "Start assessment".
- Hub "Start" buttons now deep-link with `?start=1` to skip the intro/description step (AiAssessment.jsx, CxAssessment.jsx, AssessmentHub.jsx).

**Results page:**
- Stage description now full-width (StageReveal.jsx — removed `max-w-2xl`).
- Competitive Positioning chart reworked to a wide rectangle, larger fonts, fixed overlapping axis labels (GartnerPositioningView.jsx).

**Lead-capture gate (LockedReport.jsx):**
- Replaced blur+button+modal with a full-bleed PDF-preview background + inline lead form (no box); form bare via new `bare` prop on AssessmentLeadForm.jsx.
- Preview shows the 3 gated sections; switched preview to dark mode; overlay tuned (clear top/bottom reveal bands, ~70%→90% opacity per iterations).

**6-Stage Enterprise AI Autonomy model (replaces 5-stage Assess→Train→Adopt→Govern→Scale):**
- New stages: Zero / Guided / Insight / Operational / Proactive / Full Autonomy (with human roles), per leadership doc AI_Autonomy_Maturity_Model_Sirini.docx.
- Updated scoring bands + stage copy (aiAssessment.js), staircase (MaturityStaircase.jsx, StageReveal.jsx), Radiant's Read (reportEditorial.js), playbooks (WhatAILeadersDo.jsx), PDF/HTML/email reports (generateReportPdf.js, emailSafeReport.js, HTMLReportViewer.jsx), chat KB (knowledgeBase.js), and all "5 stages / of 5" labels (Navbar, AssessmentHub, AiAssessment, ReportPreviewTeaser, assessmentContent, GartnerPositioningView).

**Navbar:**
- Header CTA "Connect with Us" → "Assess AI Readiness" → `/assessment/ai`.
- Removed the Assessments megamenu/dropdown (desktop + mobile) and its dead state/imports.
- "Contact" nav item now links to `/chat?q=Connect with our team` (opens the connect form).

**Hero (Hero.jsx):**
- Added 2 chips above the chat input with hover tooltips: "Find Your AI Readiness Gaps" → `/assessment/ai`, "Find Your CX Maturity" → `/assessment/cx`.

**Homepage (Index.jsx):**
- Moved the Free Assessment section (AssessmentEntry) directly below the hero; added "Assessment" to SectionNav order.

**Backend (radiant-chat-api):**
- All mail from `connect@radiant.digital` now copies the team — BCC on the lead-facing report, CC on internal notifications/contact (utils/mailer.js, `TEAM_CC` / `MAIL_CC`): lam.huynh@, alek.nedelkovski@, vinod.mourya@radiant.digital.
- Diagnosed SMTP `535 5.7.139` as M365 auth (not code); updated `SMTP_PASS` to a new app password — verified `AUTH OK`.

**Status:** ✅ SUCCESS (all `ai-landing-v1` builds pass; SMTP auth verified)

---

### 2026-03-10 - Reference Websites Reorganized + Onixnet Pages Fetched
**Action:** Reorganized reference-websites into devblock/ and onixnet/ subfolders; fetched 12 Onixnet pages; updated all root MD files

**Folder Structure:**
- `content/reference-websites/devblock/` — 12 DevBlock files (DESIGN reference)
- `content/reference-websites/onixnet/` — 14 Onixnet files (CONTENT reference: 12 pages + minto + bcg)

**New Onixnet Files (10):** onixnet-about.md, onixnet-solutions.md, onixnet-ai-ml.md, onixnet-data-analytics.md, onixnet-google-cloud.md, onixnet-google-workspace.md, onixnet-managed-services.md, onixnet-customer-stories.md, onixnet-partners.md, onixnet-blog.md

**Root Files Updated:** CLAUDE.md, ENHANCED_AUTOMATION_SYSTEM_v2.md, radiant-digital-context.md
**Commands Updated:** `/fetch ref` split into `/fetch ref design` + `/fetch ref content`

---

### 2026-03-10 - Content References Expanded (Onixnet + BCG + Minto Framework)
**Action:** Added content strategy references alongside existing DevBlock design references
**Command:** Manual update

**New Reference Files Created (4):**
- `content/reference-websites/onixnet-homepage.md` — Metrics-driven content patterns, headline formulas, CTA strategy from Onixnet
- `content/reference-websites/onixnet-content-strategy.md` — Storytelling framework, case study structure, metrics display patterns
- `content/reference-websites/minto-framework-guide.md` — Minto Pyramid Principle applied to web content (SCQA, answer-first, grouping in threes)
- `content/reference-websites/bcg-agentic-ai-insights.md` — BCG's 3 net-new value pools, 4 expectation gaps, 5 winning imperatives mapped to Radiant services

**Master Context Updated:**
- `content/master-context/radiant-digital-context.md` — Added sections 20-23:
  - §20 Content Writing Framework (Minto Pyramid)
  - §21 Metrics-Driven Content Strategy (Onixnet Model)
  - §22 Agentic AI Strategic Positioning (BCG-Aligned)
  - §23 Reference Website Index (design refs + content refs)
- Updated brand voice with new messaging themes and phrases
- Added BCG market metrics for content use

**Reference Strategy:**
- DevBlock = Design, UI, layout, styling, animation reference
- Onixnet = Content writing, metrics presentation, storytelling reference
- Minto Framework = Content structure methodology (SCQA, answer-first)
- BCG Research = Strategic positioning, market data, agentic AI themes

---

### 2026-03-06 - Reference Website Updated to DevBlock
**Action:** Reference website changed from Nerova (https://nerova.webflow.io/) to DevBlock (https://devblock.net/)
**Command:** Manual update
**Details:**
- Fetched 12 pages from devblock.net (homepage, about, services/capabilities, services/product-design, services/ai, services/devops, services/spatial-design, work, products/cad-lite, blog, careers, contact)
- All nerova-*.md files deleted from content/reference-websites/
- 12 new devblock-*.md files created in content/reference-websites/
- CLAUDE.md updated: `/fetch ref` URLs, reference analysis glob patterns, page counts
- ENHANCED_AUTOMATION_SYSTEM_v2.md updated: Layer 3 references, `/fetch ref` URLs/file list, status section, example output
- README.md updated: folder structure, reference website info, command descriptions, page counts
- QUICK_START.md updated: reference website info, file listings, command descriptions
- .claude/settings.json updated: WebFetch domain permission changed to devblock.net

**Files Deleted (12):**
- content/reference-websites/nerova-homepage.md
- content/reference-websites/nerova-about.md
- content/reference-websites/nerova-services.md
- content/reference-websites/nerova-projects.md
- content/reference-websites/nerova-case-studies.md
- content/reference-websites/nerova-blog.md
- content/reference-websites/nerova-contact.md
- content/reference-websites/nerova-project-brightnest.md
- content/reference-websites/nerova-project-stellarworks.md
- content/reference-websites/nerova-case-study-hyperion.md
- content/reference-websites/nerova-case-study-boldmoves.md
- content/reference-websites/nerova-style-guide.md

**Files Created (12):**
- content/reference-websites/devblock-homepage.md
- content/reference-websites/devblock-about.md
- content/reference-websites/devblock-services.md
- content/reference-websites/devblock-work.md
- content/reference-websites/devblock-contact.md
- content/reference-websites/devblock-blog.md
- content/reference-websites/devblock-careers.md
- content/reference-websites/devblock-service-product-design.md
- content/reference-websites/devblock-service-ai.md
- content/reference-websites/devblock-service-devops.md
- content/reference-websites/devblock-service-spatial-design.md
- content/reference-websites/devblock-product-cad-lite.md

**Design Insights Extracted:**
- Tagline: "Human-Driven, AI-Enhanced, Digital Solutions"
- Services: Product Design, AI, DevOps, Spatial Design
- AI Pricing: $10K / $25K / $50K transparent tiers
- Design: Clean modern corporate, animated backgrounds, light/dark mode CSS variables
- Layout: Hero-driven, card-based project showcases, hover-state interactions
- Page flow: Hero → Service Overview → Case Studies → Client Logos → Testimonials → CTA → Footer
- Clients: Elixr, BeautyTap, MINTX, LinkIt!
- Offices: Seattle WA, Ho Chi Minh City Vietnam

**Result:** ✅ SUCCESS — Reference website fully migrated from Nerova to DevBlock

---

### 2026-03-03 - Reference Website Updated to Nerova
**Action:** `/fetch ref` — Reference website swapped from Nerova to Nerova (https://nerova.webflow.io/)
**Command:** `/fetch ref`
**Details:**
- Fetched 15 pages from nerova.webflow.io (homepage, about, services, projects, case studies, blog, contact, 4 project details, 2 case study details, style guide)
- All nerova-*.md files created in content/reference-websites/
- CLAUDE.md `/fetch ref` URLs updated to actual Nerova site structure
- ENHANCED_AUTOMATION_SYSTEM_v2.md, QUICK_START.md, README.md file listings updated
- Design insights captured: dark/premium aesthetic, Figtree + Playfair Display fonts, purple-pink gradients

**Files Created (15):**
- content/reference-websites/nerova-homepage.md
- content/reference-websites/nerova-about.md
- content/reference-websites/nerova-services.md
- content/reference-websites/nerova-projects.md
- content/reference-websites/nerova-case-studies.md
- content/reference-websites/nerova-blog.md
- content/reference-websites/nerova-contact.md
- content/reference-websites/nerova-project-brightnest.md
- content/reference-websites/nerova-project-stellarworks.md
- content/reference-websites/nerova-case-study-hyperion.md
- content/reference-websites/nerova-case-study-boldmoves.md
- content/reference-websites/nerova-style-guide.md

**Design Insights Extracted:**
- Tagline: "Intelligence. Creativity. Momentum."
- Services: Creative Branding, SEO & Growth, Paid Media, Social Media
- Pricing: $99 / $999 / $2,500/month transparent tiers
- Design: Black bg, purple-pink gradients, Figtree + Playfair Display
- Animations: GSAP SplitType text reveals, scroll-triggered fade-ins
- Page flow: Hero → Social Proof → Services → Portfolio → Case Studies → Stats → Testimonials → Team → Blog → CTA

**Result:** ✅ SUCCESS — Reference content updated, ready to apply Nerova design patterns

---

### 2026-02-20 - System Initialized
**Action:** Full workspace setup and dependency installation
**Details:**
- Directory structure created (screenshots, logs, templates, outputs, scripts, docs)
- CLAUDE.md created with automation command definitions
- Master context placed at content/master-context/radiant-digital-context.md
- Base templates created (package.json, vite.config, tailwind.config, components)
- System dependencies verified (Node.js v22.21.0, npm v10.9.4)
- Playwright Chromium installed for screenshot capture

**Content Status:**
- Main website (Radiant Digital): 18 pages in content/current-website/
- Reference website (Nerova): 15 pages in content/reference-websites/
- Master context: content/master-context/radiant-digital-context.md

**Result:** System ready for page generation

---

### 2026-02-20 - Homepage Created (Full 12-Layer Automation)
**Action:** /create home
**Command:** Create homepage with full automation pipeline
**Details:**
- Layer 1: Master context analyzed (radiant-digital-context.md)
- Layer 2: Business requirements extracted — AI-first positioning, 6 enablers, 3 accelerators, enterprise/gov audience
- Layer 3: Nerova reference site patterns applied — editorial layout, numbered capabilities, testimonial cards
- Layer 4: frontend-design skill activated (distinctive aesthetics, Playfair Display + Plus Jakarta Sans)
- Layer 5: Component hierarchy planned — 9 sections, navy + gold design system
- Layer 6: React components generated (9 section components, 2 UI components)
- Layer 7: Security scan PASSED — 0 XSS, 0 secrets, 0 console.logs, 0 unused imports, 0 npm vulnerabilities
- Layer 8: Dev server launched on localhost:5173 (200 OK)
- Layer 9: Screenshots captured (desktop 1920x1080, tablet 768x1024, mobile 375x667)
- Layer 10: Visual analysis — all sections rendering, responsive layout verified
- Layer 11: Revision iteration 1 — fixed Playwright screenshot scroll to trigger whileInView animations
- Layer 12: Final delivery complete

**Result:** SUCCESS — Homepage v1 delivered

---

### 2026-02-20 - Homepage Rebuilt (Brand-Correct 12-Layer Automation)
**Action:** /create home (rebuild)
**Command:** Recreate homepage with correct Radiant Digital brand design system
**Issue Fixed:** Previous build used wrong fonts (Playfair Display / Plus Jakarta Sans) and wrong colors (navy/gold palette) instead of the mandated Radiant brand system.
**Details:**
- Layer 1-2: Master context re-analyzed — extracted brand voice, key phrases, service areas, metrics
- Layer 3: Nerova reference patterns re-applied — numbered service cards (01-06), alternating sections, hero-to-CTA flow, testimonial cards
- Layer 4: Brand Design System correctly applied:
  - Typography: Poppins (headings/body) + Inter (CTA/meta) + Raleway (fallback)
  - Primary: Brand Green #91C46B, Dark Teal #044862, Navy #09465D
  - Accents: Lime #C7DD75, Blue #6173DE, Orange #F0974E
  - Backgrounds: Alternating white / #F4F9FC (cyan) / #09465D (teal navy)
  - UI: Pill buttons (30px radius), Cards (16px radius, shadow-card), Sticky header
- Layer 5: Component hierarchy — 10 sections (added ClientLogos), 2 UI components
- Layer 6: All 18 source files rewritten with correct brand tokens via Tailwind config
- Layer 7: Security scan PASSED — 0 vulnerabilities, 0 console.logs, 0 XSS, 0 secrets, 0 unused imports
- Layer 8: npm install (0 vulnerabilities, 144 packages), vite build SUCCESS (9.07s), dev server on localhost:5175
- Layer 9: Screenshots captured with scroll-triggered animation script (3 devices)
- Layer 10: Visual analysis PASSED:
  - Desktop: 3-col service grid, stats row, 2-col framework, 3-col accelerators, testimonials, CTA, footer
  - Tablet: 2-col responsive grid, vertical stacking for framework section
  - Mobile: Single-column layout, properly sized text, full-width CTAs
- Layer 11: Revision 1 — updated capture script to scroll page before screenshot (fixes whileInView opacity)
- Layer 12: Final delivery

**Files Modified (18 files):**
- outputs/homepage/index.html (Google Fonts: Poppins, Inter, Raleway)
- outputs/homepage/tailwind.config.js (full brand color tokens, typography, shadows, radii)
- outputs/homepage/src/styles/globals.css (font-primary, brand selection color)
- outputs/homepage/src/utils/animations.js (fadeInUp, fadeInLeft, fadeInRight, stagger, scaleIn)
- outputs/homepage/src/components/ui/Button.jsx (brand-green, pill radius, Inter font)
- outputs/homepage/src/components/ui/Card.jsx (rounded-card, shadow-card, border-light)
- outputs/homepage/src/pages/HomePage.jsx (added ClientLogos section)
- outputs/homepage/src/components/HomePage/Navbar.jsx (sticky header, scroll-aware bg, brand colors)
- outputs/homepage/src/components/HomePage/Hero.jsx (teal-navy bg, brand-lime accents, trust indicators)
- outputs/homepage/src/components/HomePage/Services.jsx (numbered 01-06, tag pills, teal-dark icons)
- outputs/homepage/src/components/HomePage/Stats.jsx (50%, 40%, 30%, 20+ metrics)
- outputs/homepage/src/components/HomePage/TransformationFramework.jsx (teal bg, lime headings, numbered pillars)
- outputs/homepage/src/components/HomePage/Accelerators.jsx (brand icon colors, metrics per card)
- outputs/homepage/src/components/HomePage/Testimonials.jsx (surface-cyan bg, brand-green quotes)
- outputs/homepage/src/components/HomePage/CTA.jsx (teal-deep bg, brand-lime accent, dual CTAs)
- outputs/homepage/src/components/HomePage/Footer.jsx (teal-navy bg, lime links, contact info)
- outputs/homepage/capture-screenshots.mjs (updated port, increased animation wait)

**New File Created:**
- outputs/homepage/src/components/HomePage/ClientLogos.jsx (8 client names with hover state)

**Screenshots:**
- screenshots/desktop/homepage_desktop_20260220.png (1920x1080 full page)
- screenshots/tablet/homepage_tablet_20260220.png (768x1024 full page)
- screenshots/mobile/homepage_mobile_20260220.png (375x667 full page)

**Security Report:**
- npm audit: 0 vulnerabilities (144 packages)
- dangerouslySetInnerHTML: None
- Console statements: None
- XSS vectors: None
- Hardcoded secrets: None
- Unused imports: None

**Build Output:**
- dist/index.html: 1.05 KB
- dist/assets/index.css: 19.06 KB (gzip: 4.44 KB)
- dist/assets/index.js: 291.58 KB (gzip: 92.55 KB)

**Result:** SUCCESS — Brand-correct production-ready homepage delivered to outputs/homepage/

---

### 2026-02-20 - Case Studies Section Updated (12-Layer Automation)
**Action:** /update home case-studies
**Command:** Update the Case Studies section on the homepage

**Details:**
- Layer 1: Master context analyzed — extracted 12+ case studies from Section 11 (Commercial, Government, Health, Sports)
- Layer 2: Business requirements — showcase AI-first transformation across industries, quantified results, category filtering
- Layer 3: Nerova reference patterns applied — featured project spotlight (nerova-projects.md), problem-solution narrative (hyperion/boldmoves case studies), metrics-first presentation, card-based portfolio layout
- Layer 4-5: Planning — featured hero card + paginated grid, expanded from 6 to 12 case studies, added Government and Health & Nonprofit categories, dual-metric display per card
- Layer 6: CaseStudies.jsx completely rewritten with:
  - **Featured Case Study Hero Card:** Dark teal gradient, two-column layout with content + metrics panel, "AI-First Approach" badge, decorative dot pattern
  - **Expanded Data:** 12 case studies (up from 6) covering all master context entries
  - **7 Category Filters:** All, Customer, Infrastructure, Product & Services, Workforce, Government, Health & Nonprofit (with item counts)
  - **Enhanced Card Design:** Industry badges, dual metrics row (primary + secondary), ring-styled tags, gradient accent bars
  - **Pagination:** 6 cards per page with numbered pagination controls
  - **Empty State:** Graceful handling when no studies match a filter
  - **New Icons:** Added Shield, Building2, HeartPulse, Home, BarChart3, FileCheck, TrendingUp, ChevronLeft, ChevronRight
- Layer 7: Security scan PASSED — 0 XSS, 0 console.logs, 0 secrets, 0 unused imports, no dangerouslySetInnerHTML
- Layer 8: Vite build SUCCESS (2.68s), dev server on localhost:5178
- Layer 9: Screenshots captured at all 3 breakpoints
- Layer 10: Visual analysis PASSED:
  - Desktop: Featured hero card renders with 2-column layout, metrics panel with animated counters, 3-column card grid below with pagination
  - Tablet: Featured card stacks vertically, 2-column card grid
  - Mobile: Single-column layout, featured card fully responsive, cards stack vertically
- Layer 11: No revisions needed — visual quality verified on first pass
- Layer 12: Delivery complete

**Files Modified:**
- outputs/homepage/src/components/HomePage/CaseStudies.jsx (complete rewrite — 6 → 12 case studies, featured hero, pagination, expanded categories)

**Screenshots:**
- screenshots/desktop/case-studies-featured.png (featured card + header)
- screenshots/desktop/case-studies-grid.png (card grid + pagination)
- screenshots/tablet/case-studies.png (tablet responsive view)
- screenshots/mobile/case-studies.png (mobile responsive view)

**Security Report:**
- dangerouslySetInnerHTML: None
- Console statements: None
- XSS vectors: None
- Hardcoded secrets: None
- Unused imports: None
- All data is static/hardcoded — no user input injection vectors

**Build Output:**
- dist/index.html: 1.05 KB
- dist/assets/index.css: 48.12 KB (gzip: 8.20 KB)
- dist/assets/index.js: 329.13 KB (gzip: 101.09 KB)

**Result:** SUCCESS — Case Studies section updated with featured hero, 12 case studies, 7 categories, and pagination

---

### 2026-02-20 - Case Studies Section Simplified to Featured Only (12-Layer Automation)
**Action:** /update home case-studies
**Command:** Show only the Featured Case Study, remove all listings

**Details:**
- Layer 1: Master context analyzed
- Layer 2: Business requirement — simplify Case Studies section to spotlight a single featured case study; remove category filters, card grid, pagination, and empty state
- Layer 3: Nerova reference — featured project spotlight pattern retained
- Layer 4-5: Planning — keep section header + featured card + "View all" CTA links; remove all listing infrastructure
- Layer 6: CaseStudies.jsx rewritten:
  - Removed `useState` hook (no longer needed — no filters/pagination)
  - Removed `AnimatePresence` import (no list transitions)
  - Removed 18 unused Lucide icon imports (kept only ArrowRight, Bot, TrendingUp)
  - Removed `categories` array and `CaseStudyCard` component
  - Removed `FeaturedCard` wrapper — inlined featured card directly
  - Removed category filter pills, cards grid, pagination controls, empty state
  - Kept: section header, featured case study spotlight card, "View all case studies" CTA (desktop + mobile)
  - Converted `caseStudies` array (12 items) to single `featuredStudy` object
  - Component reduced from ~740 lines to ~220 lines
- Layer 7: Security scan PASSED — 0 XSS, 0 console.logs, 0 secrets, 0 unused imports
- Layer 8: Vite build SUCCESS (3.10s), dev server verified
- Layer 9: Screenshots captured (desktop, tablet, mobile)
- Layer 10: Visual analysis PASSED — featured card renders correctly, responsive on all breakpoints
- Layer 11: No revisions needed
- Layer 12: Delivery complete

**Files Modified:**
- outputs/homepage/src/components/HomePage/CaseStudies.jsx (simplified to featured-only)

**Screenshots:**
- screenshots/desktop/casestudies-focused.png
- screenshots/tablet/homepage-casestudies-update.png
- screenshots/mobile/casestudies-focused.png

**Build Output:**
- dist/assets/index.css: 41.96 KB (gzip: 7.34 KB)
- dist/assets/index.js: 314.30 KB (gzip: 97.63 KB)

**Result:** SUCCESS — Case Studies section now shows only the Featured Case Study spotlight card

---

### 2026-02-20 - Full Homepage Redesign with AI 3D Patterns (12-Layer Automation)
**Action:** /update home (full redesign)
**Command:** Revise landing page design for aesthetics, Nerova reference inspiration, AI 3D background patterns

**Details:**
- Layer 1: Master context analyzed
- Layer 2: Business requirement — make the homepage more aesthetically pleasing, draw inspiration from Nerova reference website, introduce AI 3D patterns throughout
- Layer 3: Nerova reference analysis (all 15 pages):
  - Bold hero sections with immersive backgrounds
  - Numbered service sections (01-06) with visual rhythm
  - High-contrast dark/light section alternation
  - Glassmorphism card effects
  - Geometric decorative elements
  - Whitespace-heavy, breathing-room layout
  - Strategic accent color usage
- Layer 4-5: Design system enhancements planned:
  - AI 3D perspective grid (CSS animated, 60deg rotateX)
  - Neural network floating nodes with connection lines
  - Pulsing orbs with blur effects
  - Hexagonal mesh pattern (SVG-based)
  - Diagonal scan line animation
  - Data stream lines for dark sections
  - Circuit-trace gradient borders between sections
  - Glass card effects (light and dark variants)
  - Gradient text treatments
  - Floating 3D geometric shapes
- Layer 6: All 11 component files rewritten + globals.css + animations.js:

  **globals.css** — Added 8 new AI pattern CSS classes:
  - `.ai-grid` — Animated perspective grid (rotateX 60deg, scrolling)
  - `.ai-nodes` / `.ai-node` — Neural network floating dots with gradient connection lines
  - `.ai-orb` — Pulsing blur orbs (6s pulse cycle)
  - `.ai-hex-mesh` — Hexagonal SVG mesh background
  - `.ai-scanline` — Diagonal scanning line animation
  - `.data-stream` — Vertical data flow lines
  - `.circuit-border` — Gradient circuit-trace section dividers
  - `.glass-card` / `.glass-card-dark` — Glassmorphism card effects

  **animations.js** — Added 4 new Framer Motion variants:
  - `floatAnimation` — Infinite vertical float
  - `pulseGlow` — Green glow pulse
  - `slideInFromBottom` — Smooth 60px slide-up
  - `rotateIn` — Rotate-scale entrance

  **Navbar.jsx** — Frosted glass navbar (`backdrop-blur-xl`), gradient logo, smoother mobile menu
  **Hero.jsx** — Full immersive redesign:
  - AI perspective grid + floating orbs + scan line + data streams
  - Floating 3D geometric shapes (cube, sphere, diamond)
  - Neural network nodes with connection lines
  - Gradient text on headline ("guide your")
  - Glass-card AI feature badges (Brain, Network, Cpu) with animated activity bars
  - Bottom gradient fade to white for smooth transition
  **Services.jsx** — Hex mesh background, glass-morphism cards, floating decorative orbs, enhanced hover glows
  **Stats.jsx** — Circuit-trace gradient borders, color-coded stat values, hover glow dots
  **TransformationFramework.jsx** — AI grid + orbs + data streams, glass-card-dark pillar cards, gradient text, left accent line on hover
  **Accelerators.jsx** — Hex mesh + gradient bg, glass cards with corner gradient overlays, live metric indicators
  **CaseStudies.jsx** — AI grid + orbs inside featured card, glass-card-dark tags/badges, circuit borders
  **ClientLogos.jsx** — Subtle gradient bg, glass-card client tiles, refined hover states
  **Testimonials.jsx** — Circuit borders, gradient author avatars, subtle green glow background
  **CTA.jsx** — Full AI immersive treatment (grid + orbs + scanline + data streams), gradient text
  **Footer.jsx** — Deep dark bg (#021620), hex mesh texture, gradient top border

- Layer 7: Security scan PASSED — 0 XSS, 0 console.logs, 0 secrets, 0 unused imports, no dangerouslySetInnerHTML
- Layer 8: Vite build SUCCESS (2.56s), dev server verified (200 OK)
- Layer 9: Screenshots captured at 3 breakpoints (desktop hero, services, case studies, CTA, full page; tablet full; mobile full)
- Layer 10: Visual analysis PASSED:
  - Desktop: Immersive hero with 3D grid + floating shapes, smooth white transition, glass service cards, dark transformation section with data streams, CTA with full AI treatment
  - Tablet: All sections responsive, grid collapses to 2-col, floating elements hidden on smaller screens
  - Mobile: Clean single-column layout, all content readable, animations graceful
- Layer 11: No revisions needed — visual quality verified on first pass
- Layer 12: Delivery complete

**Files Modified (13 files):**
- outputs/homepage/src/styles/globals.css (added 8 AI pattern CSS classes + glass effects)
- outputs/homepage/src/utils/animations.js (added 4 new Framer Motion variants)
- outputs/homepage/src/components/HomePage/Navbar.jsx (frosted glass, gradient logo)
- outputs/homepage/src/components/HomePage/Hero.jsx (full AI 3D immersive redesign)
- outputs/homepage/src/components/HomePage/Services.jsx (hex mesh, glass cards, orbs)
- outputs/homepage/src/components/HomePage/Stats.jsx (circuit borders, colored values)
- outputs/homepage/src/components/HomePage/TransformationFramework.jsx (AI grid, glass cards, data streams)
- outputs/homepage/src/components/HomePage/Accelerators.jsx (hex mesh, glass cards, gradient overlays)
- outputs/homepage/src/components/HomePage/CaseStudies.jsx (AI grid in featured card, glass tags)
- outputs/homepage/src/components/HomePage/ClientLogos.jsx (glass tiles, subtle gradients)
- outputs/homepage/src/components/HomePage/Testimonials.jsx (circuit borders, gradient avatars)
- outputs/homepage/src/components/HomePage/CTA.jsx (full AI treatment: grid + orbs + scanline + streams)
- outputs/homepage/src/components/HomePage/Footer.jsx (deep dark bg, hex mesh, gradient border)

**Screenshots:**
- screenshots/desktop/homepage-redesign-full.png (1920x1080 full page)
- screenshots/desktop/homepage-redesign-hero.png (hero viewport)
- screenshots/desktop/homepage-redesign-services.png (services viewport)
- screenshots/desktop/homepage-redesign-casestudies.png (case studies viewport)
- screenshots/desktop/homepage-redesign-cta.png (CTA + footer viewport)
- screenshots/tablet/homepage-redesign-full.png (768x1024 full page)
- screenshots/mobile/homepage-redesign-full.png (375x667 full page)

**Build Output:**
- dist/assets/index.css: 52.48 KB (gzip: 9.10 KB)
- dist/assets/index.js: 325.59 KB (gzip: 99.41 KB)

**Result:** SUCCESS — Full homepage redesign with AI 3D patterns, Nerova-inspired aesthetics, and immersive visual treatment

---

### 2026-03-03 - Homepage Fully Recreated (v2.0)
**Action:** `/create home` — Full 12-layer homepage recreation
**Command:** `recreate the homepage`

**Layers Executed:**
1. Context Analysis — Read radiant-digital-context.md + homepage.md
2. Business Requirements — Extracted brand voice, colors, typography, services, accelerators, case studies
3. Reference Analysis — Read nerova-homepage.md for design patterns (marquee, dual CTAs, stats counters)
4. Skill Activation — Applied frontend design principles, Framer Motion animations, Tailwind design system
5. Planning — 12-component hierarchy planned: Navbar, Hero, LogoMarquee, Stats, Services, TransformationFramework, Accelerators, CaseStudies, ClientLogos, Testimonials, CTA, Footer
6. React Generation — All 12 components recreated from scratch with elevated design
7. Security — No XSS vectors, no console.logs, no dangerous imports
8. Build — `npm run build` clean (338.5 kB JS, 50.98 kB CSS)
9. Screenshots — Desktop 1920x1080, Tablet 768x1024, Mobile 375x667
10. Visual Analysis — All viewports verified, responsive stacking correct
11. Auto-Revision — Case study card shadow refined
12. Delivery — PROJECT_LOG.md updated

**Key Design Improvements over v1:**
- Hero: Dynamic industry text ticker, floating stat cards (50% faster / 20+ clients / 3 regions), AI Fabric activity panel
- NEW: LogoMarquee — continuous scrolling trusted-partner ticker with hover-pause
- Stats: Animated count-up numbers with progress bars (useMotionValue + animate)
- Services: Hover-reveal metric line + animated top accent bar per card
- TransformationFramework: Hover-reveal outcome bullets with per-pillar accent colors
- Accelerators: 3-metric grid per card + pillar checklist
- CaseStudies: 6-card filterable grid (All/Customer/Workforce/Infrastructure/Product) replacing single featured card
- ClientLogos: 2-row grid layout with per-sector accent colors + 4-stat bottom bar
- Testimonials: Added star ratings + sector badge + 4th testimonial
- CTA: Dual action card layout (Let's Embark + Book Discovery Call) instead of single CTA block
- Footer: Added social icons (LinkedIn, YouTube), arrow-on-hover links, improved typography
- CSS: Fixed @import order, added dot-grid, text-gradient-green utilities, marquee keyframes

**Files Modified (14):**
- src/styles/globals.css
- src/pages/HomePage.jsx
- src/components/HomePage/Navbar.jsx
- src/components/HomePage/Hero.jsx
- src/components/HomePage/LogoMarquee.jsx (NEW)
- src/components/HomePage/Stats.jsx
- src/components/HomePage/Services.jsx
- src/components/HomePage/TransformationFramework.jsx
- src/components/HomePage/Accelerators.jsx
- src/components/HomePage/CaseStudies.jsx
- src/components/HomePage/ClientLogos.jsx
- src/components/HomePage/Testimonials.jsx
- src/components/HomePage/CTA.jsx
- src/components/HomePage/Footer.jsx

**Screenshots:**
- screenshots/desktop/homepage_desktop_20260303.png
- screenshots/tablet/homepage_tablet_20260303.png
- screenshots/mobile/homepage_mobile_20260303.png

**Status:** ✅ SUCCESS

---

### 2026-07-08 - Leadership Feedback: Role/Terminology Rename + Dynamic Suggested Next Steps
**Action:** Applied leadership feedback (items 12–21) to the `ai-landing-v1` AI assessment + report.

**Role renames (display labels only, internal keys unchanged — no scoring/routing breakage):**
- `Consultant` → `AI Practitioner` (+ `Consultant Track` → `AI Practitioner Track`).
- `Technical Lead` → `Technology Leader` (+ `Technical Track` → `Technology Track`).
- Files: data/aiAssessment.js, utils/generateReportPdf.js, components/assessment/HTMLReportViewer.jsx, pages/AssessmentHub.jsx.

**Report + assessment rename (items 14, 15 — "Adoption" out of the title, consistency):**
- Report `AI Adoption Report` → `AI Maturity Assessment` (8 spots).
- Whole assessment brand `AI Adoption Assessment`/`AI Adoption` → `AI Maturity` for consistency (PDF header, hub eyebrows, chat prompts, knowledgeBase, ContactForm comment).
- Navbar CTA `Assess AI Readiness` → `Assess AI Maturity`.
- Preserved: the `Adoption & Value` maturity dimension and lowercase "adoption" prose (only titles/labels changed).

**Dynamic Suggested Next Steps (items 16–19):**
- New `suggestedNextSteps({role, stageIndex, sectionAverages})` in data/reportEditorial.js.
- Personalized per role + autonomy stage + weakest dimension; each step tagged to Radiant's model (Assess → Train → Adopt → Scale → Sustain) with a matched service; recommended services gated by maturity band.
- Replaced the old static "Recommended Next Step" + generic CTA across all three renderers (PDF, email-safe HTML, in-app HTMLReportViewer) + AssessmentResults.

**Verification:** `npm run build` passes; engine confirmed dynamic across all 4 personas (distinct steps/phases/services each). Staged on branch `ai-test-integration` — NOT merged. Pending: leadership review (item 20) + market-leader pilot (item 21).

**Status:** ✅ SUCCESS

---

### 2026-07-09 - Homepage Hero: Persona/Maturity "Choose Your Path"
**Action:** Reworked the standalone AI site homepage hero per leadership review (Lam/Shankar) to guide visitors by AI maturity instead of pushing everyone to the assessment.

**Why:** Old hero + subhead targeted mature/expert buyers and pushed the Context Engine and the assessment together (they conflict). Target audience shifted to less-mature buyers (federal gov, credit unions, SMBs). Needed a maturity-based path built into the hero, not a modal.

**Changes (outputs/ai-landing-v1):**
- New `src/components/home/PersonaPaths.jsx` — data-driven 2-card path selector. Path A "Getting started" → routes to /assessment/ai. Path B "Scaling / hard problems (hallucinations, token cost, data integration)" → smooth-scrolls to the Context Engine section (#differentiator), skipping the assessment block. Reuses the AssessmentEntry card/motion/token recipe.
- `src/components/home/Hero.jsx` — replaced the two assessment chips with `<PersonaPaths />`; dropped now-unused ArrowRight/Brain/Target imports. Headline + chat input + metric strip unchanged.
- `src/data/siteContent.js` — generalized `brand.description` subhead ("every stage", emphasize "deploy"). Provisional copy.

**Verification:** `npm run build` clean; Playwright — 8/8 checks pass (both cards render, old chip gone, subhead generalized, Path A routes to /assessment/ai, Path B scrolls to #differentiator, no horizontal overflow @375px). Desktop + mobile screenshots reviewed.

**Handoffs:** All hero/card copy is PROVISIONAL — Deena reconciles final wording; Path B's hard-problem framing is net-new and needs sign-off. Two-vs-three paths kept switchable. Staged on branch `ai-test-integration`, NOT merged — mockup for Lam's review.

**Status:** ✅ SUCCESS

---

### 2026-07-14 - Landing Page Copy & Structure Overhaul (radiant-ai-landing-copy-spec)
**Action:** Implemented Lam's approved landing-page spec on the standalone AI site (outputs/ai-landing-v1), repositioning around the mid-market buyer (self-select by symptom, not maturity grade).

**Phase 1 - Nav + order:** Navbar → Problems We Solve · Results · Industries · How We Work · Contact + CTA "Assess Your AI Readiness" (dropped standalone Assessment + Platform). SectionNav relabeled/reordered. Index.jsx reordered per §7; Free Assessment block moved from position 2 to after Industries; AI Fabric now adjacent to the Context Engine. Contact keeps routing to /chat.
**Phase 2 - Hero:** approved subhead ("hard-won playbook…"); two journey cards (PLAN WITH CONFIDENCE / DEPLOY WITH DISCIPLINE, eyebrow-promises/headline-diagnoses); prompt placeholder → "Describe the problem you're trying to solve with AI." (Hero + Chat).
**Phase 3 - Problems We Solve accordion:** new ProblemsWeSolve.jsx replaces Solutions.jsx (deleted). Two-pane symptom-led tablist (role=tablist/tab/tabpanel, arrow-key roving, deep-link #slug via replaceState, keyed opacity cross-fade with reserved 16:10 slot = no layout shift); mobile = inline vertical accordion. solutions[] reordered to spec order with problemStatement + slug added to all 8; reused FloatingScreenshot + visualOverrides.
**Phase 4 - Sitewide voice sweep:** 0 em/en dashes in copy; AI-powered→AI-driven; leverage/comprehensive/robust/end-to-end/world-class rewritten; standalone "Radiant"→"Radiant Digital" (compounds preserved); infra band → "Powered by the infrastructure you already trust."

**Verification:** npm run build clean; grep gates 0; Playwright 18/18 (nav labels, hero copy+cards+placeholder, accordion default/click/keyboard/deep-link, page order, mobile no-overflow); desktop + mobile screenshots reviewed.

**Open items flagged (no unapproved copy invented):** trusted band mid-market rewrite (§9.1); exact solution tags[]; assistant stage-inference routing (backend); CX hero secondary link retention.

**Status:** ✅ SUCCESS — staged on branch ai-test-integration, NOT merged. Mockup for Lam's review.

---

## 2026-08-11 — AI Adoption Assessment report: Content QA revision (v2.0)

**Trigger:** `~/Downloads/AI Adoption Assessment_Content_QA.docx` (content team review) — 22 page-level items + 12 system-wide items.

**Target identified:** `src/utils/aiReportPdf.jsx` (@react-pdf/renderer). Delivery path is `AssessmentResults.jsx` → `getReportPdfBase64()` → `aiReportPdf.jsx`. Note: `src/utils/aiExecutiveReport.js` is an unreachable legacy duplicate of the same report and was left untouched — flagged for deletion.

**Files changed:**
- `src/utils/aiReportPdf.jsx` — hyphenation disabled; tables non-splitting and bound to their headings; Exhibit 1 caption; section 04 renamed Maturity Positioning; Key Takeaways 1–3 rewritten; Leading area / considerations intro gating; per-dimension 60-day plan; sector blocks generalized; CTA copy + `SCHEDULE A CALL`; methodology expanded; conclusion paragraphs 2–4 rewritten; Stage 6 branches.
- `src/data/reportEditorial.js` — Radiant's Read stage 2/3/4; score-anchored dimension steps; `SIXTY_DAY_PLAN` (4); `SECTOR_COPY` (FS + Healthcare + Government); `scoreSpreadSummary` / `balancedHeadline` / `topVsLowRead` / `conclusionComparison` / `conclusionClosing`; 14+ industries claim removed.
- `src/data/aiAssessment.js` — all six stage findings rewritten to evidence-bounded wording; gap/next-step copy; absolute claims in question contexts neutralized; Q5/Q13/Q19/Q20 marked `active: false` (served bank 23 of 27).
- `src/components/assessment/WhatAILeadersDo.jsx` — Stage 4 heading + actions 2 and 3.
- `src/utils/emailSafeReport.js`, `src/components/assessment/HTMLReportViewer.jsx` — same CTA copy + positioning rename, so web/email/PDF claims match.
- `docs/ai-assessment-report-copy-variations.md` — catalogue regenerated from this build (version, commit, date, surface map, decisions log).

**Verification:** `npm run build` clean. Three PDFs rendered from source and text-extracted: Stage 4 / Financial Services / Executive, balanced / Healthcare / Technology Leader, Stage 6 / Government / Business Leader. Confirmed no mid-word breaks, no orphaned table headings, no `->` or `...` artifacts, correct band-distribution and Stage 6 copy.

**Open (content team decision):** 5 unsourced web-only benchmark stat badges; leader titles + LinkedIn URLs need production validation.

**Status:** ✅ SUCCESS — on branch ai-test-integration, not committed.

## 2026-09-22 — Homepage: Leadership section (10 portraits)

**Trigger:** Leadership photos + titles supplied by Tushar Hande (email, 4 attachments + 6 pasted). Request: a cohesive leadership section on the homepage with uniform portraits, homepage-native styling, a weighted headline, and a micro-interaction.

**Placement:** `src/pages/Index.jsx` — between `WhatIsRadiantAI` (#differentiator) and `AssessmentEntry` (#assessment), so "why us" is immediately answered by "who us" before the assessment CTA. Registered in `SectionNav.jsx` and `Navbar.jsx` as `#leadership`.

**Files changed:**
- `public/images/leadership/*.jpg` (new, 10) — every source headshot normalised to 512×512 JPEG q88 via `sips`, so the asset set is uniform regardless of the 200–800px originals.
- `src/data/siteContent.js` — new `leadership` export (kicker, headline, body, ordered `people[]` with name / role / photo).
- `src/components/home/Leadership.jsx` (new) — header block reusing the `SocialProof` pattern (`kicker`, `grad-text` headline, `editorial-bg-num`), plus a `grid-cols-2 lg:grid-cols-5` portrait grid. 2 and 5 are the only divisors of 10, so no orphan row at any breakpoint. Framer Motion ripple stagger keyed off row/column index.
- `src/styles/globals.css` — `.portrait-*` component classes.
- `src/components/shared/SectionNav.jsx`, `src/components/shared/Navbar.jsx` — nav registration.

**Cohesion approach:** the source photos have unrelated backdrops (studio grey, office, Times Square at night, a blue circular crop). Rather than cut them out, the resting state applies `grayscale(1)` plus a `mix-blend-mode: color` duotone on a single brand ramp, a bottom fade into the card, and a radial vignette — which collapses ten different backdrops onto one value and one hue. Uniform 4:5 frame, 20px radius and card chrome do the rest.

**Micro-interaction:** hover dissolves the duotone to the true photograph (0.7s), lifts the card 8px, sweeps a diagonal sheen across the frame, scales the image to 1.055, and extends the gradient accent rule under the name from 28% to full width. Guarded by `prefers-reduced-motion` — the colour reveal stays, the movement and sheen drop.

**Verification:** `vite build` clean. Playwright screenshots at 1920×1080, 768×1024, 375×667 plus a desktop hover frame, archived under `screenshots/`. All 10 cards render; no console errors from this section; accent rules align across every row; no XSS sinks or unused imports in the new files.

**Open:** photo→name mapping follows the order the photos were pasted and needs a human check against the source email before this goes to production.

**Status:** ✅ SUCCESS — branch `leadership-imagery`.

## 2026-09-22 — Leadership section: photo→name mapping corrected

**Trigger:** Resolves the open item from the entry above. The original mapping followed the order the photos were supplied, which turned out not to match the table order; Raima re-sent each headshot captioned with its name.

**Corrections applied** (8 of 10 slots moved; every replacement re-normalised to 512×512 JPEG q88):
- Shankar Rachakonda ← photo previously on Nari Vemuru
- Srinivas Chamarthi ← photo previously on Shankar Rachakonda
- Srinivas Punnamaraju ← photo previously on Balaram Dandu
- Sandeep Sawhney ← photo previously on Gil Tadmor
- Prafull Kumar — unchanged, confirmed by hash
- Gil Tadmor ← photo previously on Srinivas Punnamaraju
- Nari Vemuru ← photo previously on Sandeep Sawhney
- Balaram Dandu ← photo previously on Srinivas Chamarthi
- Arun Srinivasan Thiruvengadam, Vish Tatavarthy — unchanged, correct by elimination

**Verification:** MD5 across `public/images/leadership/*.jpg` after each swap, to catch the transient duplicates a one-at-a-time reassignment creates. Final set: 10 files, all distinct. The eight confirmed names consumed eight distinct photos, leaving exactly the two already on slots 9 and 10 — which is what closes the mapping. Screenshots re-captured at all three breakpoints.

**Note for future photo drops:** don't infer identity from supply order. Ask for captioned photos, or verify against a named source file.

**Status:** ✅ SUCCESS — mapping confirmed, no open items.

## 2026-09-22 — Leadership section: Shankar Rachakonda photo upgraded

**Change:** `public/images/leadership/shankar-rachakonda.jpg` replaced with a 2048×2048 studio original (same subject, better source), re-normalised to 512×512 JPEG q88 like the rest of the set.

**Why it matters:** the previous file was a 500px headshot pre-cropped to a circle on a light blue field, so the circular edge showed as an arc in the top corners of the 4:5 frame. The new source is a full-bleed square on a white studio backdrop — the arc is gone and the duotone and vignette now render it as a clean edge-to-edge portrait.

**Verification:** set still 10 files, all distinct by MD5. Screenshots re-captured; the card reads at the same value as its neighbours rather than brighter.

**Status:** ✅ SUCCESS

## 2026-09-22 — Leadership section: Srinivas Chamarthi photo upgraded

**Change:** `public/images/leadership/srinivas-chamarthi.jpg` replaced with a 2048×2048 studio original (same subject), re-normalised to 512×512 JPEG q88.

**Why:** the previous file was a 400px LinkedIn-style crop and was visibly soft at desktop size. Same studio session as the new Shankar photo, so slots 1 and 2 now read as a matched pair at the head of the grid.

**Note:** this source is framed tighter than the rest — the head fills more of the 4:5 frame with less headroom. Nothing to fix in code (the crop is inherent to the source), but if a looser original exists it would sit more evenly beside its neighbours.

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints.

**Status:** ✅ SUCCESS

## 2026-09-22 — Leadership section: Sandeep Sawhney photo upgraded

**Change:** `public/images/leadership/sandeep-sawhney.jpg` replaced with a 1024×1024 studio original (same subject), re-normalised to 512×512 JPEG q88. Previous file was a 296px crop — the softest in the set.

**Effect:** three of the ten portraits (Shankar, Srinivas Chamarthi, Sandeep) are now studio shots on light backdrops, which anchors the top row. Nari's 200px file is now the weakest remaining source.

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints.

**Status:** ✅ SUCCESS

## 2026-09-22 — Leadership section: Srinivas Punnamaraju photo upgraded

**Change:** `public/images/leadership/srinivas-punnamaraju.jpg` replaced with a 1024×1024 studio original (same subject), re-normalised to 512×512 JPEG q88. Previous file was a 282px casual shot against a busy interior.

**Effect:** four of the top row's five portraits are now studio shots on light backdrops. The row reads as a commissioned set. The consequence is that the quality gap to row 2 (Gil 342px street photo, Nari 200px, Balaram 282px, Vish 347px) is now the most visible inconsistency in the section — worth closing before production.

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints.

**Status:** ✅ SUCCESS

## 2026-09-22 — Leadership section: Gil Tadmor photo upgraded

**Change:** `public/images/leadership/gil-tadmor.jpg` replaced with a 1024×1024 studio original, re-normalised to 512×512 JPEG q88.

**Why this one mattered most:** the previous file was a 342px casual street photo (green athletic top, Times Square at night). It was the only non-headshot in the set, so it read as out of place regardless of the duotone treatment — a resolution bump alone would not have fixed it. Now row 2 opens on a studio portrait.

**Remaining originals:** Nari 200px, Balaram 282px, Vish 347px, Arun 400px. Five of ten are now studio shots.

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints.

**Status:** ✅ SUCCESS

## 2026-09-22 — Leadership section: Nari Vemuru photo upgraded

**Change:** `public/images/leadership/nari-vemuru.jpg` replaced with a 1024×1024 studio original, re-normalised to 512×512 JPEG q88. Previous file was 200px — the lowest-resolution source in the set, and the one being upscaled hardest to reach 512.

**Remaining originals:** Balaram 282px, Vish 347px, Arun 400px. Six of ten are now studio shots; both rows open on one.

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints.

**Status:** ✅ SUCCESS

## 2026-09-22 — Leadership section: Prafull Kumar photo upgraded

**Change:** `public/images/leadership/prafull-kumar.jpg` replaced with a 1024×1024 studio original on a white backdrop, re-normalised to 512×512 JPEG q88.

**Why, given the old one was already decent:** the previous 800px file was sharp enough, but it was shot against a dark grey backdrop — the only one in row 1 that was. Under the duotone the whole card sat darker than its four neighbours. This was a consistency fix rather than a resolution fix, and row 1 is now five studio portraits on light backdrops.

**Remaining originals:** Balaram 282px, Vish 347px, Arun 400px. Seven of ten upgraded. Balaram is now the clear outlier — a darker, busier frame sitting between four light studio portraits in row 2.

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints.

**Status:** ✅ SUCCESS

## 2026-09-22 — Leadership section: Arun Srinivasan Thiruvengadam photo upgraded

**Change:** `public/images/leadership/arun-thiruvengadam.jpg` replaced with a 1024×1024 studio original, re-normalised to 512×512 JPEG q88.

**Open question — this was not just a resolution swap.** The previous file showed a different, visibly older man (grey hair, black suit, gold tie); the new one is a younger man with rimless glasses. So the original slot-9 photo was the wrong person, not merely a low-res version of the right one.

That matters because slots 9 and 10 (Arun, Vish) were the only two closed by elimination rather than direct confirmation — see the mapping-correction entry above. If slot 9 was wrong, slot 10 is unverified by the same reasoning. The new Arun photo also resembles the man currently on Vish's card, which is consistent with those two having been transposed in the original supply order.

**Displaced photo preserved** at `/tmp/displaced-arun-greyhair.jpg` pending a decision — it is not currently shown anywhere in the grid.

**Action needed:** confirm Vish Tatavarthy's photo directly. Do not close it by elimination a second time.

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints.

**Status:** ⚠️ SUCCESS with open item — Vish unconfirmed.

## 2026-09-22 — Leadership section: Vish Tatavarthy photo confirmed, slots 9/10 transposition resolved

**Change:** `public/images/leadership/vish-tatavarthy.jpg` replaced with a 1024×1024 studio original, re-normalised to 512×512 JPEG q88.

**Resolves the open item from the entry above.** The supplied photo is the same grey-haired man in pinstripe and gold tie that had been sitting on Arun's card — confirming slots 9 and 10 were transposed in the original supply order. Both are now directly confirmed rather than inferred, and `/tmp/displaced-arun-greyhair.jpg` is no longer orphaned: that person is Vish.

**Root cause, recorded so it is not repeated:** closing the last two slots by elimination was unsound. The argument assumed the eight confirmed names had consumed eight *correctly identified* photos, but a transposition inside the unconfirmed remainder is invisible to a uniqueness check — every file stays distinct, so the MD5 sweep that caught the earlier duplicates could not catch this. Elimination only works when the remaining set is known-good; here it was not.

**All ten photos now individually confirmed against a captioned source, and all ten are studio originals at ≥1024px except Balaram (282px).**

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints.

**Status:** ✅ SUCCESS — mapping fully confirmed; Balaram resolution is the only remaining item.

## 2026-09-22 — Leadership section: Balaram Dandu photo upgraded — photo set complete

**Change:** `public/images/leadership/balaram-dandu.jpg` replaced with a 1024×1024 studio original, re-normalised to 512×512 JPEG q88. This was the last remaining original (282px).

**All ten portraits are now studio headshots on light backdrops, at 1024px or better, each individually confirmed against a captioned source.**

**Design note worth revisiting:** the duotone layer was built to solve a problem that no longer exists. Its purpose was to collapse ten unrelated backdrops — studio grey, an office, Times Square at night, a circular crop on light blue — onto one hue and one value. Every source is now the same kind of shot on the same kind of background, so that justification is gone.

It is still worth keeping, for two reasons that are not the original one: it carries the hover micro-interaction (duotone dissolving to true colour), and ten full-colour portraits on white backdrops would sit very bright against the dark navy section. But if the section is ever restyled, the duotone should be re-argued on those grounds rather than inherited as a fix for a problem that has since been solved at the source.

**Verification:** `vite build` clean. 10 files, all distinct by MD5. Screenshots re-captured at 1920×1080, 768×1024, 375×667 plus desktop hover.

**Status:** ✅ COMPLETE — photo set final, mapping fully confirmed, no open items.

## 2026-09-22 — Leadership section: Srinivas Chamarthi reframed

**Change:** `public/images/leadership/srinivas-chamarthi.jpg` replaced with a second 1024×1024 studio original from the same session, re-normalised to 512×512 JPEG q88.

**Why:** resolves the framing note from the earlier Srinivas Chamarthi entry. The previous studio shot was cropped tight, so his head filled more of the 4:5 frame than anyone else's, with less headroom. This one is framed like the rest, and his head now sits at the same scale and height as the portraits either side of it. That was the last framing inconsistency in the set.

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints. Dev server restarted on 127.0.0.1:5179 (the previous background process ended with the prior session).

**Status:** ✅ SUCCESS

## 2026-09-22 — Leadership section: four portraits zoomed out for consistent framing

**Trigger:** Raima flagged Prafull, Shankar, Vish and Sandeep as framed tighter than the rest.

**Method:** each re-rendered from its high-res original. The subject is scaled down inside the square and placed so the crown sits at 27px (512-space), the median headroom of the six portraits already framed correctly. The freed margin is filled by edge-pixel replication. Upward that extends the studio backdrop. Downward the torso continues into the card's bottom scrim. The side fill falls outside the 4:5 crop, which holds for any scale ≥ 0.8.

| Portrait | Scale | Crown before → after | Why this scale |
|---|---|---|---|
| Prafull Kumar | 0.88 | 10 → 27 | largest head in the set |
| Sandeep Sawhney | 0.88 | 18 → 27 | largest head in the set |
| Vish Tatavarthy | 0.90 | ~1 → 27 | hair touched the top edge |
| Shankar Rachakonda | 0.93 | 24 → 27 | head already small — gentlest touch |

**Vish needed extra handling.** His hair runs to the top edge of the source, so the crown was cropped when the photo was taken. Edge replication stretched that cut hair upward into visible streaks. Instead, his top margin is filled with backdrop only (interpolated from the outer 15% of the top row on each side), and the cut hair edge is feathered into it over 14px with a smoothstep. White hair on a grey backdrop is low contrast, so the blend is effectively invisible. The other three didn't need this because their top rows are pure backdrop.

**Measurement caveat:** automated head-width measurement proved unreliable — grey and white hair against light backdrops defeats simple thresholds, and it ranked Shankar's head smallest even though he was on the list. Headroom was measured, but the choice of *which* portraits to change was Raima's call by eye, and it was followed.

**Known remaining artifact (not introduced here):** several of the studio sources carry a visible Gemini ✦ watermark in the lower right, inside the visible crop. It is faint under the scrim but present on most cards. Needs re-export without the mark, or a decision to accept it.

**Verification:** 10 files, all distinct by MD5. Raw files inspected for fill artifacts; screenshots re-captured at all three breakpoints.

**Status:** ✅ SUCCESS — one open item: Gemini watermark.

## 2026-09-22 — Leadership section: Shankar Rachakonda shoulder line aligned

**Trigger:** Raima noted Shankar's shoulders sat higher than the rest of row 1.

**Measured** (row where the jacket first covers 75% of the visible 4:5 band, 512-space): Shankar 275; rest of row 1 331–352, median 341. About 66px (13% of the frame) high.

**Root cause:** his head is the smallest in the set, since his source is shot from further back. With headroom matched to everyone else's, a smaller head means a shorter crown-to-shoulder distance, so the shoulder line lands higher.

**Options considered:**
- *Translate down only.* Aligning the shoulders this way would push his headroom from 27px to ~90px, leaving his head floating low under an empty band and breaking the headroom consistency set in the previous entry. Rejected.
- *Enlarge, then place.* Scaling him up brings his head size in line with the others, which drops the shoulders with it. Chosen.

**Applied:** re-rendered from the 2048px original at 1.10× (up from 0.93×), crown placed at 48px, the new `place.py` generalising `zoomout.py` to scales above 1. The 22px top margin is edge-filled backdrop; his source's top row is clean backdrop, so no feathering was needed.

**Result:** shoulder line 275 → 335, inside the row's 331–352 range. Head size now close to Srinivas Chamarthi's beside him, and headroom (48) close to his as well.

**Note:** this partly reverses the 0.93 zoom-out from the previous entry. That entry fixed headroom; this one fixes the shoulder line, and for Shankar the two goals pull in opposite directions because of how his source was shot. Enlarging was the only way to satisfy the shoulders without breaking the headroom.

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints.

**Status:** ✅ SUCCESS — Gemini watermark still open (see previous entry).

## 2026-09-22 — Leadership section: new photo for Nari Vemuru

**Change:** `public/images/leadership/nari-vemuru.jpg` replaced with a new studio photo supplied by Raima (768×1024 source).

**⚠️ Identity check requested.** This photo appears to show a different person from both earlier Nari photos: the original 200px headshot and the studio version that replaced it both showed a younger, clean-shaven man, while this one is visibly older, with grey at the sides and a prominent grey mustache. Applied as instructed, since Raima is the authority on who is who, but flagged for confirmation before production. If it turns out to be a mix-up, the previous version is recoverable from git (`0cb17d2`).

**Processing:**
- Source is 3:4 portrait, not square. Squared by cropping 768×768 from the top, keeping the head and discarding lower torso the card would never show.
- Measured at scale 1: head width 194 (in row 2's range), but shoulders at 348 against row 2's 364–384, with headroom already 53 against ~27. Same pattern as Shankar, so the same fix: enlarge, then place.
- Placed with `place.py` at 1.12× with the crown at 40px. This was a zoom-in, so the result is a pure crop with no synthesised pixels.

**Result:** shoulder line 370 (row 2: 364–384), head width 217 (close to Arun's 222), headroom 40.

**Verification:** 10 files, all distinct by MD5; screenshots re-captured at all three breakpoints.

**Status:** ⚠️ SUCCESS pending identity confirmation. Gemini watermark still open.

## 2026-09-22 — Leadership section: Sandeep Sawhney moved to second position

**Change:** `src/data/siteContent.js` — Sandeep Sawhney's entry moved from 4th to 2nd in `leadership.people`, directly after Shankar Rachakonda. Srinivas Chamarthi and Srinivas Punnamaraju each shift one place right. No other files touched; the grid renders in array order.

**Order now:** Shankar Rachakonda · Sandeep Sawhney · Srinivas Chamarthi · Srinivas Punnamaraju · Prafull Kumar / Gil Tadmor · Nari Vemuru · Balaram Dandu · Arun Srinivasan Thiruvengadam · Vish Tatavarthy.

**Verification:** rendered order read back from the DOM (`.portrait-name`) and matches; screenshots re-captured. Row 1's shoulder alignment is unaffected, since all four row-1 portraits involved were already inside the same 331–352 band.

**Status:** ✅ SUCCESS

## 2026-09-22 — Leadership section: grid reordered

**Change:** `src/data/siteContent.js` — Prafull Kumar moved from 5th to 8th in `leadership.people`. Gil Tadmor moves up into row 1; Nari and Balaram shift one place left.

**Order now (per Raima):**
- Row 1: Shankar Rachakonda · Sandeep Sawhney · Srinivas Chamarthi · Srinivas Punnamaraju · Gil Tadmor
- Row 2: Nari Vemuru · Balaram Dandu · Prafull Kumar · Arun Srinivasan Thiruvengadam · Vish Tatavarthy

**Verification:** rendered order read back from the DOM and matches; screenshots re-captured.

**Side effect on shoulder alignment** (75% jacket coverage, 512-space). Earlier entries aligned shoulders within each row, and moving portraits between rows changes the comparison set:
- Row 1: Shankar 335, Sandeep 341, Srinivas C 352, Srinivas P 341, **Gil 364** — Gil sits ~12–20px lower than the rest of the row. Minor.
- Row 2: Nari 370, Balaram 374, **Prafull 331**, Arun 380, Vish 384 — Prafull sits ~45px (≈9% of the frame) higher than his neighbours, visibly. Comparable to the Shankar offset Raima flagged earlier (66px).

Not corrected in this change: the fix would mean enlarging Prafull, which partly reverses the zoom-out Raima asked for on him. Raised with Raima for a decision.

**Status:** ✅ SUCCESS — open: Prafull shoulder offset in row 2 (awaiting decision), Nari identity confirmation, Gemini watermark.

## 2026-09-28 — Leadership section: Prafull Kumar designation updated

**Change:** `src/data/siteContent.js` — role updated from "Executive Director | Global Head of AI Strategy, Solution Engineering & New Technology Enablement" to "Vice President | Global Head of AI & Digital Transformation".

**Side effect:** the shorter title wraps to two lines instead of three, so row 2's cards are slightly shorter. No layout work needed — grid rows size to their tallest card.

**⚠️ Surname discrepancy, not actioned.** Raima's instruction named "Prafull Khare"; the entry has read "Prafull Kumar" since the original table supplied by Tushar Hande. Only the designation was changed. Needs confirmation of which surname is correct — the displayed name is unchanged either way until then.

**Verification:** rendered name and role read back from the DOM; screenshots re-captured at all three breakpoints.

**Environment note:** the scratchpad was cleared between sessions, so the image-processing helpers (`place.py`, `zoomout.py`, `measure.py`, `shoulders.py`) are gone. They are not in the repo. Any further reframing means recreating them — worth committing under `outputs/ai-landing-v1/scripts/` if reframing continues. Also, Vite bound to IPv6 `[::1]` on this restart, the opposite of the previous session's IPv4-only bind, so the working dev URL changed.

**Status:** ✅ SUCCESS — open: Prafull surname, Prafull shoulder offset in row 2, Nari identity, Gemini watermark.

## 2026-09-28 — Leadership section: Srinivas Chamarthi designation updated

**Change:** `src/data/siteContent.js` — role updated from "Senior Vice President & Business Head for TMT Business" to "SVP & Business Head - Commercial Markets". Applied verbatim as supplied.

**Style inconsistency, not actioned.** This is the only card using the abbreviation "SVP"; the other four senior VPs read "Senior Vice President, …". It is also the only one using a hyphen separator rather than a comma or pipe. Left as supplied since it was given as explicit copy, but flagged — "Senior Vice President, Commercial Markets" would match the rest of the grid.

**Verification:** rendered roles read back from the DOM for all ten cards; screenshots re-captured at all three breakpoints.

**Status:** ✅ SUCCESS — open: SVP abbreviation style, Prafull surname, Prafull shoulder offset, Nari identity, Gemini watermark.

## 2026-09-28 — Leadership section: new photo for Gil Tadmor

**Change:** `public/images/leadership/gil-tadmor.jpg` replaced with a new studio photo supplied by Raima (2048×2048 source).

**⚠️ Identity check requested.** The previous Gil photo (navy suit, blue tie, swept-back grey hair) and this one (charcoal check suit, patterned tie, lighter white hair, freckled complexion) do not look like the same person. Applied as instructed, but flagged for confirmation before production. The previous version is recoverable from git (`e35a7bc`).

**Processing:**
- Measured at scale 1 (512-space): crown 6, shoulder line 333. Headroom was far tighter than row 1's (26–50), and the head is large.
- Placed at 0.92× with the crown at 30px. Top margin is edge-filled white backdrop; side fill falls outside the 4:5 crop; the bottom ~17 rows are replicated jacket under the dark scrim.

**Result:** crown 30, shoulder line 336. Row 1 by the same measure: Shankar 326, Sandeep 324, Srinivas C 352, Srinivas P 339, so Gil is now inside the row's band. The previous photo sat low, at 363.

**Verification:** 10 files, all distinct by MD5; screenshots captured at desktop, tablet, and mobile (`screenshots/*/leadership-gil.png`).

**Known artifact:** this source also carries the Gemini ✦ watermark in the lower right, inside the visible crop. It is faint under the scrim, like the others.

**Status:** ⚠️ SUCCESS pending identity confirmation. Open: Nari identity, Prafull shoulder offset, Gemini watermark.

## 2026-10-09 — Leadership section: new photo for Arun Srinivasan Thiruvengadam

**Change:** `public/images/leadership/arun-thiruvengadam.jpg` replaced with a new studio photo supplied by Raima (1824×2346 source).

**Processing:**
- Source is portrait and shot close: at full width (512-space) the crown sits at 37 and the shoulder line at 433, well below row 2, with a head noticeably larger than his neighbours'.
- Placed at 0.86× with the crown at 30px, using the full-height source so the lower frame is real jacket rather than fill. Top margin (2px) and the side fill are edge-replicated; the side fill falls outside the 4:5 crop.

**Result:** crown 30, shoulder line 371. Row 2 by the same measure: Nari 351, Balaram 374, Prafull 330, Vish 384. The previous Arun photo measured 352.

**Verification:** 10 files, all distinct by MD5; screenshots captured at desktop, tablet, and mobile (`screenshots/*/leadership-arun.png`). Dev server restarted on 127.0.0.1:5179.

**Known artifact:** this source also carries the Gemini ✦ watermark in the lower right, inside the visible crop, faint under the scrim.

**Status:** ✅ SUCCESS — open: Gil and Nari identity confirmation, Prafull shoulder offset, Gemini watermark.

## 2026-10-09 — Leadership section: Lam Huynh and Elizabeth Holland added

**Change:** two people appended to `leadership.people` in `src/data/siteContent.js`, with new portraits `public/images/leadership/lam-huynh.jpg` and `elizabeth-holland.jpg`. Names and photos only; `role` is an empty string for both until Raima supplies designations.

**Photo processing** (sources: Lam 512×512 on a grey-blue backdrop, Elizabeth 480×640 against a blurred office):
- Subjects cut out with rembg (`birefnet-portrait` model, run locally) and composited onto a flat near-white backdrop (246,247,249). Mattes checked against magenta; hair edges are clean on both. Only the background was replaced — no pixels of either person were generated or retouched.
- Lam: placed at 1.05× with the crown at 30px. A zoom-in, so a pure crop.
- Elizabeth: placed at 0.87× (of source pixels), top-aligned. Her hair runs off the top edge of the source, so there is no headroom to give her without inventing hair; she is the one portrait with none. Side fill falls outside the 4:5 crop.
- Neither source carries the Gemini ✦ watermark.

**Layout** (`src/components/home/Leadership.jsx`):
- 12 people at 5-up leaves a row of 2. The grid is now a centred flex-wrap with the same column widths and gaps (2-up below lg, 5-up from lg), so the short last row sits centred instead of hanging left. Rows 1 and 2 are unchanged.
- Cards take `!h-auto` so flex stretch keeps every card in a row the same height (the `.portrait-card` rule's `height: 100%` only worked under grid).
- When `role` is empty the accent rule and role line are not rendered, and the image alt text is the name alone.

**Verification:** 12 cards in the DOM; per-row card heights equal at desktop (404 / 406 / 354); 12 image files, all distinct by MD5; screenshots at desktop, tablet, and mobile (`screenshots/*/leadership-12.png`).

**Status:** ✅ SUCCESS — open: designations for Lam and Elizabeth, Elizabeth headroom (needs a source with space above the head), Gil and Nari identity confirmation, Prafull shoulder offset, Gemini watermark.

## 2026-10-12 — Leadership section: Elizabeth Holland zoomed out

**Trigger:** Raima flagged Elizabeth's portrait as too zoomed in.

**Change:** `public/images/leadership/elizabeth-holland.jpg` re-rendered from the same cut-out at 0.76× of source pixels (was 0.87×), with the crown at 28px instead of touching the top edge. Head size and headroom now match Lam beside her and the rows above.

**Synthesised pixels (small, disclosed):**
- *Crown.* Measuring the matte showed the source frame cuts only ~4px off the top of her hair (69px wide at the top row), not the larger amount assumed in the previous entry. That sliver is closed by stretching the top 40 rows of those columns upward along a parabola (max 4.5px), with the end slope matched to the real outline and an anti-aliased edge.
- *Shoulders.* At this scale the photo is 365px wide, so ~23px of fill is visible on each side of the 4:5 crop. It continues each shoulder's downward slope from the edge column (black blazer on white), and sits under the card's scrim.
- No other pixels of her are altered.

**Verification:** close-up at 2× and screenshots at desktop, tablet, and mobile (`screenshots/*/leadership-12.png`); 12 files, all distinct by MD5.

**Status:** ✅ SUCCESS — the "Elizabeth headroom" open item from the previous entry is closed. Open: designations for Lam and Elizabeth, Gil and Nari identity confirmation, Prafull shoulder offset, Gemini watermark.

## 2026-10-12 — Leadership section: designations use a hyphen separator

**Change:** `src/data/siteContent.js` — seven roles changed to the "Title - Area" pattern already used for Srinivas Chamarthi ("SVP & Business Head - Commercial Markets"). The comma after the title (and the "|" in Prafull Kumar's) becomes " - ". Wording is otherwise unchanged; CEO and Chief Growth Officer have no area and are untouched.

**Verification:** role text read back from the DOM (`.portrait-role`) and matches.

**Status:** ✅ SUCCESS

## 2026-10-12 — Leadership section: cache-bust Elizabeth Holland's portrait

**Trigger:** Raima's screenshot still showed the earlier, tighter crop (hair touching the top edge) after the zoomed-out file was in place.

**Cause:** the file on disk and the one the dev server serves are identical (MD5 match), so the browser was showing a cached copy of the same filename.

**Change:** `src/data/siteContent.js` — photo path is now `/images/leadership/elizabeth-holland.jpg?v=2`, so the browser fetches it fresh. Image file unchanged.

**Verification:** fresh-browser screenshot shows her with headroom matching Lam's.

**Status:** ✅ SUCCESS

## 2026-10-13 — Leadership section: Nari Vemuru title updated, Vish Tatavarthy removed

**Changes** (`src/data/siteContent.js`):
- Nari Vemuru's role: "Senior Vice President - Client Operations" → "Senior Vice President - Client Operations and Federal Market".
- Vish Tatavarthy's entry removed. His portrait `public/images/leadership/vish-tatavarthy.jpg` is deleted as it is no longer referenced; recoverable from git.

**Layout effect:** 11 people. Desktop: 5 + 5 + 1, with Lam Huynh moving up into row 2 and Elizabeth Holland alone and centred in row 3. Tablet and mobile (2-up): Elizabeth alone and centred in the last row.

**Note:** Gil Tadmor's role is still "Senior Vice President - Federal Market", so "Federal Market" now appears in two titles. Left as is pending confirmation.

**Verification:** 11 cards in the DOM; names and Nari's role read back and match; no remaining references to Vish in `src/`; screenshots at desktop, tablet, and mobile (`screenshots/*/leadership-11.png`).

**Status:** ✅ SUCCESS

## 2026-10-13 — Leadership section: four placeholders added, Gil Tadmor title updated

**Changes:**
- `src/data/siteContent.js` — Gil Tadmor's role: "Senior Vice President - Federal Market" → "Senior Vice President - Tracklynk". This also resolves the duplicate "Federal Market" noted in the previous entry.
- `src/data/siteContent.js` — four entries appended with `photo: null` and an empty role: Uma Rani, RK, Alek, Subba Rao.
- `src/components/home/Leadership.jsx` — when `photo` is null the card renders a `.portrait-placeholder` (Lucide `User` silhouette) instead of the image and duotone layer.
- `src/styles/globals.css` — `.portrait-placeholder` styles; backdrop tuned to the value of a duotoned studio shot so the cards sit level with the rest under the scrim.

**Layout:** 15 people, 5 + 5 + 5 on desktop. Row 3: Elizabeth Holland · Uma Rani · RK · Alek · Subba Rao. Tablet and mobile (2-up) end with Subba Rao alone and centred.

**Verification:** 15 cards in the DOM, three rows at desktop, no page errors; names and Gil's role read back and match; screenshots at desktop, tablet, and mobile (`screenshots/*/leadership-15.png`).

**Status:** ✅ SUCCESS — open: photos, full names and designations for the four placeholders; designations for Lam and Elizabeth.

## 2026-10-13 — Leadership section: placeholder renamed to Alek Nedelkovski

**Change:** `src/data/siteContent.js` — placeholder name "Alek" → "Alek Nedelkovski". Photo and designation still pending.

**Verification:** dev server serves the updated name.

**Status:** ✅ SUCCESS

## 2026-10-13 — Leadership section: placeholder renamed to Rama Kandarpa

**Change:** `src/data/siteContent.js` — placeholder name "RK" → "Rama Kandarpa". Photo and designation still pending.

**Verification:** dev server serves the updated name.

**Status:** ✅ SUCCESS

## 2026-10-13 — Leadership section: placeholder renamed to Subba Rao Kambhampalli

**Change:** `src/data/siteContent.js` — placeholder name "Subba Rao" → "Subba Rao Kambhampalli". Photo and designation still pending.

**Verification:** dev server serves the updated name.

**Status:** ✅ SUCCESS

## 2026-10-13 — Leadership section: Subba Rao Kambhampalli designation added

**Change:** `src/data/siteContent.js` — role set to "Associate Director" (was empty). Photo still pending.

**Verification:** role text read back from the DOM.

**Status:** ✅ SUCCESS

## 2026-10-13 — Leadership section: placeholder renamed to Umarani Rudravarju

**Change:** `src/data/siteContent.js` — placeholder name "Uma Rani" → "Umarani Rudravarju". Photo and designation still pending.

**Verification:** dev server serves the updated name.

**Status:** ✅ SUCCESS

## 2026-10-13 — Leadership section: Umarani Rudravarju designation added

**Change:** `src/data/siteContent.js` — role set to "Practice Director - Information Technology" (was empty). Photo still pending.

**Verification:** role text read back from the DOM.

**Status:** ✅ SUCCESS

## 2026-10-13 — Leadership section: Alek Nedelkovski designation added

**Change:** `src/data/siteContent.js` — role set to "Manager - Learning and Development" (was empty). Photo still pending.

**Verification:** role text read back from the DOM.

**Status:** ✅ SUCCESS

## 2026-10-13 — Leadership section: Lam Huynh designation added

**Change:** `src/data/siteContent.js` — role set to "Practice Director - Digital Experience" (was empty).

**Verification:** role text read back from the DOM.

**Status:** ✅ SUCCESS

## 2026-10-13 — Leadership section: Elizabeth A. Holland name and designation

**Change:** `src/data/siteContent.js` — name "Elizabeth Holland" → "Elizabeth A. Holland" (as Raima wrote it); role set to "UX Research Manager - Digital Experience" (was empty).

**Verification:** name and role read back from the DOM.

**Status:** ✅ SUCCESS — open: designation for Rama Kandarpa; photos for the four placeholders.

## 2026-10-14 — Leadership section: Umarani Rudravarju designation changed

**Change:** `src/data/siteContent.js` — role "Practice Director - Information Technology" → "Practice Director - Applications Development and Integration".

**Verification:** role text read back from the DOM.

**Status:** ✅ SUCCESS

## 2026-10-14 — Leadership section: Rama Kandarpa designation added

**Change:** `src/data/siteContent.js` — role set to "Practice Director - Data Engineering" (was empty). Every card now has a designation. Photo still pending.

**Verification:** role text read back from the DOM.

**Status:** ✅ SUCCESS — open: photos for Umarani Rudravarju, Rama Kandarpa, Alek Nedelkovski, Subba Rao Kambhampalli.

## 2026-10-14 — Leadership section: Subba Rao Kambhampalli designation extended

**Change:** `src/data/siteContent.js` — role "Associate Director" → "Associate Director - Applications Development and Integration".

**Verification:** role text read back from the DOM.

**Status:** ✅ SUCCESS

## 2026-10-14 — Leadership section: Umarani Rudravarjula surname corrected

**Change:** `src/data/siteContent.js` — name "Umarani Rudravarju" → "Umarani Rudravarjula".

**Verification:** name read back from the DOM.

**Status:** ✅ SUCCESS

## 2026-10-14 — Leadership section: photo added for Alek Nedelkovski

**Change:** new `public/images/leadership/alek-nedelkovski.jpg` (from a 1024×1024 studio photo supplied by Raima); his entry in `src/data/siteContent.js` now points to it instead of `photo: null`, so the placeholder silhouette is replaced.

**Brief:** head size proportionate to the other portraits, shoulder line consistent with the rest.

**Reference set** (512-space; crown / shoulder line / head width, men only for head width): shoulders 324–381, median ~345; head widths 186–216, median ~198; crowns mostly 26–30.

**Processing:**
- At scale 1: crown 11, shoulder 393, head 236 — head ~19% larger than the median and shoulders below the range.
- 0.85× matched the head (201) but left shoulders at 385, still below the range: his shoulders slope steeply, so the 75%-coverage row sits low.
- Chosen: **0.82× with the crown at 28**. Head 194 (≈ median), shoulder 370 (inside the range, alongside Arun 371 and Balaram 374), crown 28.
- Fill: 46px each side (outside the 4:5 crop, which starts at 51); 23px of clean white backdrop at the top; the bottom ~73 rows extend shirt, tie and jacket straight down, under the card's scrim.

**Known artifact:** the source carries the Gemini ✦ watermark in the lower right, inside the visible crop, faint under the scrim, as on the other studio shots.

**Verification:** desktop close-up at 2× including hover state; 12 image files, all distinct by MD5.

**Status:** ✅ SUCCESS — open: photos for Umarani Rudravarjula, Rama Kandarpa, Subba Rao Kambhampalli; Gemini watermark.

## 2026-10-14 — Leadership section: photo added for Rama Kandarpa

**Change:** new `public/images/leadership/rama-kandarpa.jpg` (from a 1024×1032 studio photo supplied by Raima); his entry in `src/data/siteContent.js` now points to it instead of `photo: null`.

**Processing:** squared by cropping 8px off the bottom, then resized to 512. No scaling or placement needed: at scale 1 the source already measures crown 25, shoulder line 354, head width 196, against the set's medians of ~30 / ~345 / ~198. No synthesised pixels.

**Known artifact:** Gemini ✦ watermark in the lower right, faint under the scrim, as on the other studio shots.

**Verification:** row 3 captured at 2× on desktop; 13 image files, all distinct by MD5.

**Status:** ✅ SUCCESS — open: photos for Umarani Rudravarjula and Subba Rao Kambhampalli; Gemini watermark.

## 2026-10-14 — Leadership section: new front-facing photo for Lam Huynh

**Change:** `public/images/leadership/lam-huynh.jpg` replaced with a new front-facing studio photo supplied by Raima (1024×1024, white backdrop), following the earlier request to have him face the camera. The previous cut-out version is recoverable from git history once committed, or from this session's earlier entry. Photo path in `src/data/siteContent.js` is now `lam-huynh.jpg?v=2` so browsers fetch the new file rather than a cached copy.

**Processing:** at scale 1 the source measured crown 33, shoulder line 354, head width 186 (low end of the set's 186–216). Placed at 1.04× with the crown at 30px. A zoom-in, so a pure crop with no synthesised pixels; the backdrop is already white, so no cut-out was needed.

**Result:** crown 30, shoulder line 362, head width 192. Row 2 by the same measure: Nari 351, Balaram 374, Prafull 330, Arun 371.

**Known artifact:** Gemini ✦ watermark in the lower right, faint under the scrim.

**Verification:** row 2 captured at 2× on desktop.

**Status:** ✅ SUCCESS — open: photos for Umarani Rudravarjula and Subba Rao Kambhampalli; Gemini watermark.

## 2026-10-26 — CX Maturity Assessment rebuilt to mirror the AI assessment
- **Action:** Rebuilt /assessment/cx from radiant-cx-maturity-assessment.md: 2 role tracks (Executive, Practitioner), 12 questions on a 1-5 scale, 4 dimensions, 5-stage ladder (Reactive → Embedded), findings, next step, positioning (Strategic Maturity / Execution Readiness), What CX Leaders Do, and a 9-section executive briefing PDF.
- **Files:** src/data/cxAssessment.js (rewritten), src/data/cxReportEditorial.js (new), src/utils/cxReportPdf.jsx (new), src/pages/CxAssessment.jsx, src/pages/Chat.jsx, src/pages/AssessmentHub.jsx, src/components/assessment/{AssessmentResults,ProfileForm,ScoreBars,GartnerPositioningView,WhatAILeadersDo,LockedReport}.jsx, src/utils/{generateReportPdf,emailSafeReport,aiReportPdf}.js(x), src/data/{assessmentContent,knowledgeBase}.js
- **AI assessment:** unchanged behaviour (shared components gained optional props with AI defaults; aiReportPdf only gained `export` keywords).
- **Result:** ✅ build passes; scoring verified at all stage boundaries; web + PDF + email HTML verified for the Meridian Outfitters sample.

## 2026-10-28 — Telecom data-governance case studies added (business + technical)
- **Action:** Added the two case studies from Verizon_Case_Study_Final_Updated.pdf (client kept anonymous as "Fortune 500 Telecom Provider"). Business version: compact card in the homepage "Proof, Not Promises" section + chat entry `cs-data-governance`. Technical version: chat deep dive `cs-data-governance-technical`, cross-linked from the business entry. Both listed in the proof / all / telecom case-study grids and the CDO persona path; technical version in the CTO persona path. PDF CTAs route to the contact card. Both added to the chat backend's LLM context (CS-T6, CS-T7).
- **Files:** outputs/ai-landing-v1/src/components/home/CaseStudy.jsx, outputs/ai-landing-v1/src/data/knowledgeBase.js, outputs/radiant-chat-api/knowledge/radiantContext.js
- **Result:** ✅ build passes; chat routing verified for new and existing entries; homepage card checked at desktop and mobile widths.

## 2026-10-28: Hero: CX Maturity card + header CTA update
- **Action:** Replaced the hero "Take the CX Maturity Assessment" text link with a third persona card ("Lead With Experience" → /assessment/cx, opens the CX profile form). Equal-height cards with bottom-aligned CTAs; 3 columns at lg+, stacked below. Header CTA renamed "Assess Your AI and CX Readiness" and now smooth-scrolls to #assessment (from other routes: navigates to /#assessment, Index scrolls on hash).
- **Files:** outputs/ai-landing-v1/src/components/home/PersonaPaths.jsx, src/components/shared/Navbar.jsx, src/pages/Index.jsx
- **Verified:** vite build OK; Playwright at 1920/1280/768/375; CX card → /assessment/cx profile step; CTA scroll on home and from /assessment/cx.
- **Status:** ✅ Complete

## 2026-10-28: Hero CX card CTA copy
- **Action:** CX card CTA "Take the CX assessment" → "See how your CX measures up" (aligns with "See where you stand"); still routes to /assessment/cx.
- **Files:** outputs/ai-landing-v1/src/components/home/PersonaPaths.jsx
- **Status:** ✅ Complete (vite build OK)

## 2026-10-28: Governance case study moved off homepage
- **Action:** Removed the "Governing unstructured & structured data" card from the homepage Proof, Not Promises section (CaseStudy.jsx restored to last commit). Case study remains on the inner case-studies view (/chat?q=Show+me+all+case+studies) as a grid card opening the full cs-data-governance detail. Grid thumbnail changed to /images/ai-agents-photo.jpg to avoid duplicating the adjacent Revenue Assurance image.
- **Files:** outputs/ai-landing-v1/src/components/home/CaseStudy.jsx, src/data/knowledgeBase.js
- **Verified:** vite build OK; Playwright: homepage has no governance card; View More → grid card → detail view renders.
- **Status:** ✅ Complete

## 2026-10-28: Prafull Khare title in AI assessment contact cards
- **Action:** Title "Executive Director | Global Head of AI Strategy, Solution Engineering, & New Technology Enablement" → "Vice President - Global Head of AI & Digital Transformation" (matches Leadership section).
- **Files:** outputs/ai-landing-v1/src/components/assessment/HTMLReportViewer.jsx, src/utils/aiReportPdf.jsx, src/utils/aiExecutiveReport.js, src/utils/emailSafeReport.js; outputs/ai-assessment-executive-pdf/index.html
- **Status:** ✅ Complete (vite build OK; no old title remains)

## 2026-10-29: Governance case studies merged into one
- **Action:** Replaced the two governance case studies (business "Governing Telecom Data by Its Contents" + technical "Classifying Telecom Data by Its Contents") with one: "Governing Unstructured and Structured Data by Its Contents", content verbatim from the updated PDF (exec summary + 4 key results, problem, 4-principle solution, technical deep dive, outcomes + deployment status, before/after comparison table, closing + CTA). Unstructured accuracy now 82% (was 80–82%). All grids point to the single case study; old names kept as keywords so earlier links still resolve. Chat API context CS-T6/CS-T7 merged into CS-T6.
- **Files:** outputs/ai-landing-v1/src/data/knowledgeBase.js; outputs/radiant-chat-api/knowledge/radiantContext.js
- **Verified:** vite build OK; Playwright: all-case-studies grid shows one card, all 7 sections render; no mobile page overflow.
- **Status:** ✅ Complete

## 2026-10-29: Governance case study moved to first position
- **Action:** "Governing Unstructured and Structured Data by Its Contents" moved to the first card in every case-study grid it shares (View More / all case studies, proof grid, telecom grid).
- **Files:** outputs/ai-landing-v1/src/data/knowledgeBase.js
- **Status:** ✅ Complete (vite build OK; Playwright confirms first card)

## 2026-10-29: Case study metric tiles: unit sizing + full labels
- **Action:** Case-study metric values ending in a unit word (e.g. "0.47 sec") render the unit at half size on the same line; metric labels no longer truncated (line-clamp removed) so all tiles show full text and stay row-aligned.
- **Files:** outputs/ai-landing-v1/src/pages/Chat.jsx (CaseStudyCard)
- **Status:** ✅ Complete (vite build OK; Playwright desktop 1440 + mobile 375)

## 2026-10-29: Case study layout & hierarchy redesign (governance case study)
- **Action:** Full-width content: removed max-width caps on case-study header subtitle, hero subtitle, text-card body; widened grid subtitles; removed empty space under metrics when no quote. New `numbered-points` card (large 01/02/03 numbers, accent highlight, optional footnote) used for The Problem (orange) and Outcomes (green, 6 points + Deployment Status). New `before-after` card: Before → After order, featured Classification transformation (75–85% → 93%, "What changed" line built from existing facts) plus 3 supporting comparisons aligned via subgrid. Content wording unchanged.
- **Files:** outputs/ai-landing-v1/src/pages/Chat.jsx, src/data/knowledgeBase.js
- **Verified:** vite build OK; Playwright 1440/768/375, no horizontal overflow. Screenshots: screenshots/{desktop,tablet,mobile}/cs-governance-*.png
- **Status:** ✅ Complete

## 2026-10-29: Governance case study: refined Before & After content
- **Action:** Updated from revised PDF. Pages 1–4 unchanged (verified identical). Before & After replaced: title "From Name Based Classification to Content Based Governance"; rows Classification Accuracy (featured, 75–85% → 93%), Unstructured Data Governance, Data Classification Scale, Processing Efficiency. Removed old sub-titled rows (Governance Review, Coverage) and the composed "What changed" line. Before/After boxes now support single-statement sides; unit word in stats ("sec") rendered at half size to match metric tiles. Chat API context updated to match.
- **Files:** outputs/ai-landing-v1/src/data/knowledgeBase.js, src/pages/Chat.jsx; outputs/radiant-chat-api/knowledge/radiantContext.js
- **Status:** ✅ Complete (vite build OK; Playwright 1440/768/375, no overflow)

## 2026-10-29: LinkedIn links on Leadership cards
- **Action:** Added `linkedin` URLs for 13 leaders (Shankar, Sandeep, Prafull, Srinivas Chamarthi, Arun, Balaram, Srinivas Punnamaraju, Lam, Elizabeth (Beth) Holland, Umarani, Rama, Alek, Nari); LinkedIn badge (top-right of portrait, opens in new tab, rel="noopener noreferrer", aria-label) renders only when a URL exists. Gil Tadmor and Subba Rao Kambhampalli have no URL yet, so no badge.
- **Files:** outputs/ai-landing-v1/src/data/siteContent.js, src/components/home/Leadership.jsx
- **Status:** ✅ Complete (vite build OK; Playwright verified all 13 hrefs)

## 2026-10-29: Before & After: no repeated numbers in supporting text
- **Action:** Supporting text under each stat no longer repeats the figure: "Reported accuracy using column names and descriptions" (75–85%), "Confirmed accuracy after governance analyst review" (93%), "Average detection accuracy, enabling column level classification" (82%), "Unique columns tested" (15,000+), "Average processing time per column in structured data testing" (0.47 sec). Stats unchanged.
- **Files:** outputs/ai-landing-v1/src/data/knowledgeBase.js
- **Status:** ✅ Complete (vite build OK)

## 2026-10-29: Before & After featured stat 75–85% → 85%
- **Action:** Classification Accuracy "Before" stat shows "85%" (was "75–85%") per user request. Supporting text unchanged.
- **Files:** outputs/ai-landing-v1/src/data/knowledgeBase.js
- **Status:** ✅ Complete (vite build OK)

## 2026-10-29: LinkedIn link for Gil Tadmor
- **Action:** Added https://www.linkedin.com/in/gtadmor/ to Gil Tadmor's leadership card (badge now shows).
- **Files:** outputs/ai-landing-v1/src/data/siteContent.js
- **Status:** ✅ Complete (vite build OK)

## 2026-10-30: Leadership: LinkedIn on names (Lam's feedback)
- **Action:** Removed the LinkedIn badge from the portrait images (image markup back to committed state). Each leader's name is now the LinkedIn link (new tab, rel="noopener noreferrer", aria-label), with a small muted LinkedIn icon after the name; name + icon turn brand-green on hover/focus. Subba Rao Kambhampalli has no URL, so his name stays plain text.
- **Files:** outputs/ai-landing-v1/src/components/home/Leadership.jsx
- **Status:** ✅ Complete (vite build OK; Playwright verified 14 name links, 0 links inside images)

## 2026-10-30: Leadership: LinkedIn icon as the link, right-aligned
- **Action:** Names back to plain text. LinkedIn icon (14px, muted → brand-green on hover/focus) is the link, in the name row, right-aligned at the card's padding; icon box is one name-line tall so it aligns with the first line on wrapped names. New tab, rel="noopener noreferrer", aria-label. Images untouched. No icon for Subba Rao Kambhampalli (no URL).
- **Files:** outputs/ai-landing-v1/src/components/home/Leadership.jsx
- **Verified:** vite build OK; Playwright 1440/768/375: 14 correct hrefs, icon top = name top, 17px right inset on every card, no overlap. Screenshots: screenshots/{desktop,tablet,mobile}/leadership-linkedin.png
- **Status:** ✅ Complete

## 2026-10-30: Leadership: explicit two-line names + rule alignment fix
- **Action:** Added `nameLines` (display-only) so "Umarani / Rudravarjula" and "Subba Rao / Kambhampalli" break onto two lines; `name` unchanged for alt text, aria-labels, keys. Fixed pre-existing 1.5px misalignment on two-line names (lg:text-sm reset line-height to 20px vs 2.75em min-height) by pinning lg:leading-snug on name + LinkedIn icon box; all 15 cards now 38.5px name block, accent rules level.
- **Files:** outputs/ai-landing-v1/src/data/siteContent.js, src/components/home/Leadership.jsx
- **Status:** ✅ Complete (vite build OK; Playwright measured equal rule offsets)

## 2026-10-30: Case study table of contents (section dots)
- **Action:** SectionNav made configurable (sections, scrollRoot, revealAfter, visibilityClass, ariaLabel); homepage defaults unchanged (11 dots verified). Chat shows the same dot nav when the latest answer is a case study (first card type 'case-study'): sections built from the answer's own cards: Overview, Key Results, Client Voice (if quote), then each later card's kicker/title. Anchors added to case-study card, metrics, quote and each card; nav tracks the chat's scroll panel. Shown xl+ (≥1280px) so it never overlaps the chat column.
- **Files:** outputs/ai-landing-v1/src/components/shared/SectionNav.jsx, src/pages/Chat.jsx
- **Verified:** vite build OK; Playwright: governance = 8 dots, clicks jump + active state follows; hospitality = 2 dots; non-case-study answer = no nav; homepage = 11 dots.
- **Note:** chat API (radiant-chat-api/handlers/staticHandler.js) has its own KB copy without the governance case study; production answers may differ from the local KB.
- **Status:** ✅ Complete

## 2026-10-30: Governance case study: closing CTA line removed
- **Action:** Removed "Ask Radiant Digital to examine data restricted by default and identify which governance policies apply to its contents." from the "Built to Keep Learning and Scale" card. Follow-up chip unchanged.
- **Files:** outputs/ai-landing-v1/src/data/knowledgeBase.js
- **Status:** ✅ Complete (vite build OK)

## 2026-10-30: Contact card CTA heading (Lam's feedback)
- **Action:** "Let's Start a Conversation" → "Let's Talk About Your Data" on the contact-details card. Updated in site KB and both chat-API copies (staticHandler + cardBuilder prompt example) so all paths match. Body, form, and layout unchanged.
- **Files:** outputs/ai-landing-v1/src/data/knowledgeBase.js; outputs/radiant-chat-api/handlers/staticHandler.js, utils/cardBuilder.js
- **Status:** ✅ Complete (vite build OK; API files syntax-checked)

## 2026-10-30: Contact card heading → "Let's Discuss Your Data Challenges"
- **Action:** Replaced "Let's Talk About Your Data" with "Let's Discuss Your Data Challenges" in site KB and both chat-API copies.
- **Files:** outputs/ai-landing-v1/src/data/knowledgeBase.js; outputs/radiant-chat-api/handlers/staticHandler.js, utils/cardBuilder.js
- **Status:** ✅ Complete (vite build OK)

## 2026-11-05: CX Maturity Assessment: question stems rewritten (Part 2 review)
- **Action:** Replaced all 20 question stems with the reviewer's "Suggested" wording (P1–P12 practitioner, E1–E12 executive; shared P1/E1, P4/E4, P7/E7, P10/E10). Fixes: comma lists → parentheses/"such as", one ask per stem, "not just X" endings removed. Avg stem length ~19 → 12.8 words. "Why this matters" lines, answer options, scoring, track selection unchanged. AI assessment (similar wording) not touched.
- **Not yet applied (needs wording sign-off):** reviewer's two notes: trim heavy level 5 options; neutralise commercial-only answer language (board, revenue, ROI, marketing budgets, compensation, competitive advantage) for federal respondents.
- **Files:** outputs/ai-landing-v1/src/data/cxAssessment.js
- **Verified:** vite build OK; node check of all 20 stems + 12 questions per track; Playwright walkthrough (practitioner + executive) shows new Q1 wording.
- **Status:** ✅ Stems complete

## 2026-11-05: CX Maturity Assessment: answer options trimmed + sector-neutral
- **Action:** Applied reviewer's two notes. (1) All 20 level-5 options trimmed and de-jargoned (avg 15.4 → 12.1 words, in line with level 4 at 12.3), each still a clear step above level 4. (2) Commercial-only language made sector-neutral for federal/public respondents: board → senior/top leadership, ROI → outcome targets, compensation → performance reviews, growth/competitive advantage → business or mission results, marketing budgets → program or operations budgets; P3 ladder and E12 L1/L4 aligned to "business or mission". 27 options changed in total. Question stems, "Why this matters", scoring untouched.
- **Files:** outputs/ai-landing-v1/src/data/cxAssessment.js (47 lines total with the stem rewrite)
- **Verified:** vite build OK; scan finds no remaining board/revenue/ROI/compensation/competitive-advantage terms in options; Playwright executive walkthrough shows new L5 text.
- **Status:** ✅ Complete (drafts: pending reviewer sign-off)

## 2026-11-05: CX answer-option changes reverted (drafts kept for team review)
- **Action:** Per user, reverted all 27 answer-option edits; live CX assessment answers are back to their original wording. Only the 20 question stems from the screenshot remain changed. Drafts saved for team review at docs/cx-assessment-answer-options-draft.md (not applied).
- **Files:** outputs/ai-landing-v1/src/data/cxAssessment.js (diff vs HEAD = 20 question lines only); docs/cx-assessment-answer-options-draft.md (new)
- **Status:** ✅ Complete (vite build OK)

## 2026-11-05: Assessment readability (Part 1 review), AI + CX
- **Action:** Applied review fixes in the shared components so both assessments (standalone + in-chat) stay consistent. Headings: Poppins 900 → 700, letter-spacing -0.6/-0.75px → normal, line-height 1.33 → 1.4 (questions) / 1.2 → 1.3 (profile). Labels 11–12px → 13px min (section label, % complete, track/question count, question title, scale legend, "Your role/details", role descriptions, "Optional: add now or later", errors, option numbers), muted grey → secondary grey. Answer options 14px grey → 16px near-white (white/85) as the reference; chat "Why this matters" 12px → 14px.
- **Files:** outputs/ai-landing-v1/src/components/assessment/{ProfileForm,QuestionRunner,AssessmentQuestionCard}.jsx
- **Verified:** vite build OK; Playwright computed styles on AI + CX profile and question screens and in-chat question: no text < 13px, no 900 weight. Before/after screenshots: screenshots/desktop/assessment-readability-*.png
- **Status:** ✅ Complete

## 2026-11-05: Assessment flow + accessibility (Parts 3, 4, small stuff), AI + CX
- **Flow:** Next disabled until an answer is selected. Marketing nav replaced during the assessment by a stripped header (logo + "Exit" on intro / "Save and exit" during questions); full nav returns on results. Progress now saved in the browser while answering (resume at same question with "Welcome back… Start over" notice; cleared on intro/results; storage access guarded). "Why this matters" moved below the options (standalone + chat). Role choice: "Required" tag, radiogroup semantics, 2px accent border + glow + check icon when selected, divider separating it from optional details.
- **Accessibility:** One h1 per screen (intro heading, question, results heading; h2 inside chat). Progress bars have role=progressbar + aria-valuenow/min/max/valuetext (standalone + chat). Polite live region announces "Question N of 12. <question>" after Next/Back.
- **Small stuff:** Tab titles "AI Maturity Assessment | Radiant AI" / "CX Maturity Assessment | Radiant AI". og:title / twitter:title now "Radiant AI – Enterprise AI Solutions" (matches <title>).
- **Files:** src/components/assessment/{AssessmentHeader (new),ProfileForm,QuestionRunner,AssessmentQuestionCard,AssessmentResults}.jsx, src/utils/assessmentProgress.js (new), src/pages/{AiAssessment,CxAssessment,Chat}.jsx, index.html
- **Verified:** vite build OK; Playwright end-to-end on both assessments (header, h1, title, Next disabled/enabled, progressbar, live region, why-below-options, save/exit/resume, results nav + cleared progress) and chat regression. Screenshots: screenshots/desktop/assessment-flow-*.png
- **Status:** ✅ Complete

## 2026-11-06: CX answer options simplified and made sector-neutral (applied)
- **Action:** Per Lam's direction, rewrote all 100 CX assessment answer options: simplified wording, removed "X, not Y" contrast tails, replaced commercial-only terms (board, ROI, compensation, competitive advantage, marketing budgets) with sector-neutral wording. Level averages now 8.2–11.4 words (level 5 was 15.4). Scores and question selection unchanged. Fixed swapped E12 level 1/4 rows from the earlier draft. "Why this matters" lines unchanged; 4 with contrast phrasing flagged in the review doc.
- **Files:** outputs/ai-landing-v1/src/data/cxAssessment.js; docs/cx-assessment-answer-options-review.md (before/after + QA checklist, replaces the -draft doc)
- **Verified:** vite build OK
- **Status:** ✅ Complete (pending Raima's QA pass)

## 2026-11-06: CX answer QA fixes
- **Action:** Applied 5 QA fixes: Q3P L1 (sector-neutral "no defined value"), Q11P L2 and L5 (restore training gap and EX→CX link), Q8P L5 (restore "human-centered design"), Q12E L4 (restore attribution to CX). Q11P L5 trimmed to 13 words ("Everyone is trusted to act...").
- **Files:** outputs/ai-landing-v1/src/data/cxAssessment.js; docs/cx-assessment-answer-options-review.md
- **Status:** ✅ Complete (vite build OK)

## 2026-11-11: Light/Dark theme parked; lighter assessment background kept
- **Action:** Removed the Light/Dark theme system and toggle from the working branch. All theme work (three passes from today, plus docs/theme-system.md) is saved on branch `theme-light-dark` (commit 080c480) to bring back later. Kept only the lifted navy background (#010F1E → #0B1A2C) on the assessment hub, AI and CX assessments, including the assessment header and the locked-report fade. Homepage and Chat are back to their committed state.
- **Files:** outputs/ai-landing-v1/tailwind.config.js (new `assessment-bg` colour), src/pages/{AssessmentHub,AiAssessment,CxAssessment}.jsx, src/components/assessment/{AssessmentHeader,LockedReport}.jsx
- **Verified:** vite build OK; Playwright: /assessment and /assessment/ai render on rgb(11,26,44), no theme toggle present.
- **Status:** ✅ Complete

## 2026-11-11: CX Q2E option 2 broadened (stakeholder feedback)
- **Action:** Per Lam Huynh's review, option 2 named only specific teams, so respondents whose CX sits elsewhere (e.g. IT) had no fit. Changed "Service, communications, or marketing leaders handle it informally." → "Leaders in service, marketing, IT, or other teams handle it informally." Scoring unchanged.
- **Files:** outputs/ai-landing-v1/src/data/cxAssessment.js; docs/cx-assessment-answer-options-review.md
- **Status:** ✅ Complete (vite build OK)

## 2026-11-11: Light/Dark theme reverted again
- **Action:** Reverted the restored Light/Dark theme and toggle. The working tree is back to commit 2d4d9fe: no toggle, original site colours, and assessments on the lighter navy (#0B1A2C) as committed. The latest theme state (site-wide toggle plus the assessments' original dark background override) is saved on branch `theme-light-dark` as commit 6bda18c for later.
- **Files:** none changed relative to 2d4d9fe (apart from this log)
- **Status:** ✅ Complete

## 2026-11-11: Assessment readability pass (AI + CX + hub, dark only, no toggle)
- **Action:** Improved readability across both assessments without a theme toggle. Measured real text contrast (computed colour × opacity over composited backgrounds) and adjusted colour values rather than opacity alone. Assessment palette (scoped `.rd-assessment`): page #0B1A2C; opaque card and option surfaces (#11233A / #182C44) instead of 2.5–6% white; off-white text #E6EDF4 (less glare); secondary #BAC6D4; muted floor #9DACBE; CX purple text #7C8FEB; control borders #64778E (≥3:1); tracks #26405C; 2px focus ring. Answer options get distinct default, hover, selected (2px edge, tint and solid badge) and focus states. Reused the token-converted assessment components from branch `theme-light-dark`, minus the toggle and light mode. The site-wide `:root` tokens keep the original palette, so the homepage and Chat are unchanged. Added accessible names to the logo and social links in the shared Navbar and Footer (no visual change). Glows, gradients, layouts, content, questions and scoring are unchanged.
- **Files:** outputs/ai-landing-v1/src/styles/theme.css (new), src/theme/tokens.js (new), src/main.jsx, tailwind.config.js, src/pages/{AssessmentHub,AiAssessment,CxAssessment}.jsx, src/components/assessment/{AssessmentHeader,AssessmentLeadForm,AssessmentQuestionCard,AssessmentResults,Dropdown,GartnerPositioningView,LockedReport,ProfileForm,QuestionRunner,ResultsContact,ScoreBars,StageReveal,WhatAILeadersDo}.jsx, src/components/shared/{Navbar,Footer}.jsx (aria-labels only); docs/assessment-readability.md (new)
- **Verified:** vite build OK. Text below AA: 51 → 0 (hub, profile, questions, results, unlock modal; AI and CX). axe-core: 0 violations across all screens and states (dropdown, form errors, modal). No overflow at 1440/768/375. Homepage pixel-identical to HEAD; Chat differs only in its animated orb. Screenshots: screenshots/{desktop,tablet,mobile}/assessment-readability-*.png
- **Status:** ✅ Complete

### 2026-11-11 — Assessment headings softened
- **Action:** Lowered assessment heading/primary text from #E6EDF4 to #D6DEE8 (feedback: "What … organizations do" headline too bright). Still 11.7:1+ on cards, well above AA, and above secondary text (#BAC6D4) so hierarchy holds.
- **Files:** outputs/ai-landing-v1/src/styles/theme.css, docs/assessment-readability.md
- **Status:** ✅ Verified on CX results (computed colour rgb(214,222,232))

### 2026-11-12 — AI Maturity report email recipients fixed
- **Action:** Hard-set AI Maturity routing in the chat API mailer (no longer depends on MAIL_CC / REPORT_NOTIFY_EMAIL). Respondent email: from MAIL_FROM (connect@radiant.digital), BCC Lam Huynh, Alek Nedelkovski, Vinod Mourya. Team email "New AI Maturity lead — [name]": To connect@ + hello@radiant.digital, CC the same three. CX unchanged (still env-driven) pending its own decision.
- **Files:** outputs/radiant-chat-api/utils/mailer.js
- **Status:** ✅ Verified with a fake mail transport (no real email sent). Needs backend redeploy to take effect.

### 2026-11-12 — CX Maturity report email recipients fixed
- **Action:** Added fixed CX Maturity routing in the chat API mailer. Respondent email: from MAIL_FROM (connect@radiant.digital), BCC Lam Huynh, Elizabeth (Beth) Holland. Team email "New CX Maturity lead — [name]": To connect@ + hello@radiant.digital, CC Lam Huynh, Beth Holland, Tushar Hande, Deena Bhattacharjee. AI routing unchanged.
- **Files:** outputs/radiant-chat-api/utils/mailer.js
- **Status:** ✅ Verified with a fake mail transport (no real email sent). Needs backend redeploy.

### 2026-11-12 — AI & CX assessment deployment package
- **Action:** Built an assessment-only release on baseline `614ad16` (2026-08-12, last deployment per git/.env backup): CX assessment rebuild + content updates, AI assessment updates, flow/a11y/readability pass, hero "Lead With Experience" card + "Assess Your AI and CX Readiness" CTA, fixed AI/CX email routing. Excluded leadership section, governance case study, contact heading, theme work. Added PHP port of `/api/assessment-report` (Option B, not executed: no PHP runtime available) and Apache reference config. Found and fixed: header CTA scroll stopped short below 1024px (hidden SectionNav mounting → Framer Motion scroll restore); fix applied to release and, uncommitted, to working branch (SectionNav.jsx, Chat.jsx).
- **Files:** deploy/radiant-assessments-deploy-2026-11-12.zip (new); outputs/ai-landing-v1/src/components/shared/SectionNav.jsx, src/pages/Chat.jsx (uncommitted fix)
- **Verified:** vite build OK; Playwright E2E 122/123 on release build (5 full submissions via Node API → STARTTLS test SMTP sink, recipients/BCC/subjects/PDF checked; axe 0 violations on all assessment screens). Remaining failure = homepage axe findings identical to the Aug 12 build. Homepage text diff vs baseline = hero card, header CTA, CX card copy only.
- **Status:** ✅ Package ready; open items listed in package README §7.

## 2026-11-25: CX Maturity Assessment v2.0, step 1 (Executive track)
- **Action:** Applied Beth's v2.0 draft (Nov 17, 2026) to the Executive track and the shared scoring/results mechanics. Practitioner track left on v1 pending step 2.
- **Files:** outputs/ai-landing-v1/src/data/cxAssessment.js, data/cxReportEditorial.js, components/assessment/{QuestionRunner,AssessmentQuestionCard,AssessmentResults,ScoreBars}.jsx, pages/{CxAssessment,Chat}.jsx, utils/{assessmentProgress.js,cxReportPdf.jsx}
- **Changes:** 12 exec items + R1 with v2 wording, tips and linked sources; hidden scores + Don't know; v2 scoring (min answers, I3 and all-dimensions caps, strengths/focus rules, tie order); exec strength/gap copy; v2 stage descriptions, cap messages, next steps, Results Check reading, low-confidence and single-respondent notes; progress storage key bumped to v2.
- **Verification:** `npm run build` passes; Playwright walk of exec track (desktop 1920x1080, mobile 375x667), no page errors. Screenshots: screenshots/{desktop,mobile}/cx-v2-exec-*.png
- **Status:** Done, awaiting review. Open: results-page comparison content, profile-screen consent/federal routing, practitioner track.

## 2026-12-07: CX Maturity Assessment v2.0, Beth's call feedback (step 1b)
- **Action:** Applied Beth's follow-up (call + written notes) except the screen/report split, which is on hold pending Lam's decision. Privacy notice and opt-in dropped per Beth; federal routing is phase 2.
- **Files:** outputs/ai-landing-v1/src/data/{cxAssessment,cxReportEditorial}.js, components/assessment/{AssessmentResults,ScoreBars,StageReveal,WhatAILeadersDo}.jsx, pages/CxAssessment.jsx, utils/{cxReportPdf.jsx,emailSafeReport.js}
- **Changes:** CX positioning chart and Early Movers/Progressing/CX Leaders groups removed from screen, PDF and email, kept behind `CX_BENCHMARKS_ENABLED = false`; "What CX Leaders Do" → "What Embedded organizations do" (top stage, no benchmark callout); "6-12 months" line and "Competitive positioning vs. CX leaders" bullet removed; new no-stage card (answered X of 12) with "Go back to the questions"; "Not enough answers to score" greyed rows (screen and reports; unscored dimensions no longer ranked as 0.0 in reports); new all-≥3.5 focus copy; new I3 cap message. AI assessment unchanged.
- **Verification:** `npm run build` passes; node checks of cap, withheld, all-≥3.5 and null-dimension cases; Playwright walk (desktop 1440, mobile 375), no page errors; PDF and email generated without errors. Screenshots: screenshots/{desktop,mobile}/cx-v2-step1b-*.png
- **Status:** Done, awaiting review. On hold: screen vs. report split (Lam). Pending: practitioner track.

### 2026-12-07 — CX results: strength / focus area / next step summary
- Added `CxSummaryCard` to `outputs/ai-landing-v1/src/components/assessment/AssessmentResults.jsx` (free section after the score bars): one sentence for strength, one for focus area, plus the recommended next step. Sourced from `buildCxFindings` and `recommendCxNextStep`, the same functions the PDF uses.
- PDF and email report unchanged (they already carry this content and more).
- Build: pass. Visual check: not run.

### 2026-12-11 — CX results: summary card removed
- Removed `CxSummaryCard` (strength / focus area / next step) from `AssessmentResults.jsx`; it repeated the Score by dimension section. Build: pass.

### 2026-12-11 — CX report: paragraph for every dimension
- Added `cxDimensionReads()` to `outputs/ai-landing-v1/src/data/cxAssessment.js`: one reading per dimension (score band copy; focus areas reuse the gap copy).
- PDF (`utils/cxReportPdf.jsx`) and email report (`utils/emailSafeReport.js`): "What We See" now shows all four dimensions in fixed order with score, reading label, focus-area flag and paragraph. It replaces the separate strengths list and considerations cards, so nothing is repeated.
- Build: pass. Sample PDF + email generated and checked.
- 2026-12-11: added focus-area opening line (`cxDimensionReadsIntro`) to "What We See" in PDF and email. Build: pass.

### 2026-12-11 — CX v2 deployment package (for Mallikarjun)
- **Action:** Built a website-only release on top of the 2026-11-12 release (614ad16 + its patch) + the 13 assessment source files changed since (bd72760..040aa60); Chat.jsx takes only the CX "Don't know" hint (case-study change left out). No backend, Apache or DB change. Leadership/case-study work stays excluded.
- **Fix found in QA:** PDF "Dimension by dimension" heading could sit alone at the foot of a page; heading, intro and first dimension now kept together (`utils/cxReportPdf.jsx`, uncommitted in working branch, included in the package).
- **Files:** deploy/radiant-cx-assessment-update-2026-12-11/ (+ .zip: README, CHANGE_SUMMARY, FILE_MANIFEST, DEPLOYMENT_CHECKLIST, 1-frontend/dist, 4-source patches, 6-qa), deploy/radiant-server-upload-2026-12-11.zip (public_html only)
- **Verified:** release build OK; Playwright E2E 144/145 (5 full submissions through the release Node API to a local test mail server; routing, BCC, subjects, PDF content incl. new section and 60-day plan; axe 0 violations on all assessment screens). The one failure is the homepage axe findings, identical to the live 11-12 build. Delta patch reproduces the release source exactly.
- **Status:** ✅ Package ready. Must confirm before go-live: the 11-12 release is what's live (README §1).

## 2026-12-11: CX Maturity Assessment v2.0, step 2 (Practitioner track)
- **Action:** Moved the Practitioner track to Beth's v2.0 draft (Nov 17, 2026). Both tracks now run on v2.
- **Files:** outputs/ai-landing-v1/src/data/cxAssessment.js, src/utils/assessmentProgress.js, src/utils/cxReportPdf.jsx, src/pages/CxAssessment.jsx
- **Changes:** Added S2P, S3P, I2P, D2P, D3P, C2P (v2 wording, tips, sources); practitioner list is now S1, S2P, S3P, I1, I2P, I3, D1, D2P, D3P, C1, C2P, C3 + R1, so practitioners get I3 (and its Stage 4 cap), C3 and the Results Check. Retired v1 items Q1–Q12P removed. Practitioner strength / foundational / development copy replaced with the v2 practitioner table. Saved progress kept: storage key unchanged (v2); progress saved by the live 2026-12-11 build with old practitioner IDs is carried to v2 IDs (`migrateCxProgress`, Q6P/Q12P dropped) and resumes at the first unanswered question. PDF filename now follows the track (was always "Executive").
- **Verification:** Every practitioner question, option and tip matched word for word against the v2 draft (0 mismatches); node checks of I3 cap, Don't know, findings and next step; `npm run build` passes; Playwright walk of the practitioner track (desktop 1920x1080, mobile 375x667) shows all 13 items in order, results page renders, no page errors (only the pre-existing third-party pixel 400); practitioner PDF generated (9 pages, practitioner copy only). Screenshots: screenshots/{desktop,mobile}/cx-v2-pract-*.png
- **Status:** Done. Packaged separately (next entry).

### 2026-12-11 — CX Practitioner v2 deployment package (for Mallikarjun)
- **Action:** Website-only release on top of the live 2026-12-11 CX v2 release. Rebuilt that release from 614ad16 + the 2026-11-12 patch + its 13 changed files (output byte-identical to the live package), then added the 4 practitioner source files. No backend, Apache or DB change.
- **Files:** deploy/radiant-cx-practitioner-update-2026-12-11/ (+ .zip: README, CHANGE_SUMMARY, FILE_MANIFEST, DEPLOYMENT_CHECKLIST, 1-frontend/dist, 4-source, 6-qa), deploy/radiant-server-upload-2026-12-11-practitioner.zip (public_html only)
- **Verified:** Playwright E2E 169/170 on the release build (5 full submissions via the release's Node API → STARTTLS test SMTP sink; practitioner v2 questions, practitioner-only PDF copy, PDF filename per track, resume of progress saved by the live build). Remaining failure = homepage axe findings, same as the previous run. Clean checkout of 614ad16 + the new baseline patch rebuilds byte-identical dist. Found: the previous package's baseline patch omitted files new in that release (its dist was correct); noted in the new README §7.
- **Status:** ✅ Package ready.

### 2026-12-11 — CX tips: sources removed (folded into the Practitioner package)
- **Action:** Removed the "Source: …" line and research links under each "Why this matters" tip, both CX tracks, on the assessment page and in the chat. Tip text unchanged. The source data stays in cxAssessment.js as internal reference (not rendered).
- **Files:** outputs/ai-landing-v1/src/components/assessment/QuestionRunner.jsx (SourceLine removed), src/components/assessment/AssessmentQuestionCard.jsx, src/data/cxAssessment.js (comment only). Package deploy/radiant-cx-practitioner-update-2026-12-11/ updated in place: dist, both patches, changed-files (now 6), FILE_MANIFEST (10 new assets incl. CSS), CHANGE_SUMMARY §C, README, DEPLOYMENT_CHECKLIST, 6-qa/README; both zips rebuilt.
- **Verified:** Clean checkout of 614ad16 + previous package patch reproduced the previous dist byte-for-byte; with the fix applied, the new baseline patch rebuilds the packaged dist exactly. Playwright on the release build: tip present, no "Source:" text, 0 research links (6-qa/screenshots/desktop/cx-question-no-sources.png). Full E2E not re-run (scoring, PDF and email don't use sources).
- **Status:** ✅ Package ready.

### 2026-12-11 — Complete CX Assessment deployment package (all changes since 2026-11-12, for Mallikarjun)
- **Action:** One cumulative, website-only package superseding both earlier 2026-12-11 packages: Executive + Practitioner v2.0, results page, Scores by Dimension, PDF report, email HTML, saved-progress handling. Rebuilt from a clean 614ad16 + baseline patch (dist byte-identical to the Practitioner package). Confirmed no CX change exists outside the release tree (the remaining branch differences are Leadership, case-study TOC and data-governance work, deliberately excluded). Backend (Node mailer.js, PHP mailer) and DB unchanged since 2026-11-12; reference copies included, marked UNCHANGED.
- **Files:** deploy/radiant-cx-assessment-full-update-2026-12-11/ (+ .zip): README (step-by-step for Linux/Apache/PHP), CHANGE_SUMMARY, FILE_MANIFEST, DEPLOYMENT_CHECKLIST, 1-frontend/{dist,apache}, 2-backend-node-UNCHANGED, 3-backend-php-UNCHANGED, 4-source (new release-vs-2026-11-12-release.patch, 13 files, plus baseline patch), 5-database, 6-qa; deploy/radiant-server-upload-cx-full-2026-12-11.zip (public_html only).
- **Verified:** The 11-12→release patch reproduces the release source exactly. E2E 170/171 with the build served by Apache 2.4 using the package .htaccess rules (/api proxied to the release Node API → STARTTLS SMTP sink); the only failure is the homepage axe findings, same as 11-12. New check: progress saved by the 11-12 build starts fresh. curl: SPA fallback, index.html no-cache, assets immutable, /api 404 is JSON. Both zips verified to match the tested build; no secrets inside. Not verified: the PHP mailer (a PHP runtime could not be installed: brew failed on outdated CLT, and the static-binary download was blocked), so it is covered by checklist §E on staging. Note: emailHtml is generated but unused by both backends, so the email body is unchanged and the report changes arrive in the PDF.
- **Status:** ✅ Package ready.
