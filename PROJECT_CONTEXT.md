# AcademIQ — PROJECT_CONTEXT (update after every stage)
## Decisions
- Concept "The Vector": logo arrow (geometry in components/ui/Arrow.tsx, ARROW_POINTS) is the link/CTA/loader/transition motif.
- Stack: Next.js 14 App Router + TS + Tailwind 3 + GSAP (hero) + Motion (components) + Supabase (Stage 6). Fonts via @fontsource (offline-safe).
- Tokens in tailwind.config.ts. Brand gradient #75C9D9→#3E9FD7→#1C6FC2→#0443AB (deep end estimated from logo; re-sample real pixels).
- Gradient only on hero arrow. Text links use brand-deep (contrast). No stock photos. All stats/opportunities labelled PLACEHOLDER/DEMO.
- Lenis NOT on Opportunities Board/admin. Animate transform/opacity only; honour prefers-reduced-motion.
## Status
- Stage 1 design system ✅ (Button, Badge, Card, Arrow). Stage 2 nav+hero ✅.
- Not done yet: arrow page-transition/loader, intro "split", Explore dropdown, sticky-nav scroll state, favicon/logo SVG asset, visual QA in real browsers.
## Stage 3 ✅ (homepage complete, all content demo/placeholder)
- Hero refined: ink token = Deep Navy #08152B; arrow opacity 25%; CTA = Explore Programmes; pills one baseline; clean geometric arrow underline.
- Content lives in lib/data.ts (founder, cofounders, coreTeam, programmes, opportunities, events, fields, stats). Photos: set `photo` on a Profile, files in /public/team/.
- Sections in components/sections/{Editorial,Listings,People,Closing}.tsx; Avatar = neutral SVG placeholder; Reveal = Motion scroll reveal (reduced-motion aware).
- Nav links anchor to homepage sections; other CTAs are href="#" placeholders until pages exist.
## Next: Stage 4 Opportunities Board, then 5–9 per PRD.

## Leadership redesign (spotlight carousel)
- Central people data: lib/leadership.ts (LEADERSHIP = Hisham/Luqman/Diyana; CORE_TEAM = Naja/Amna/Shaana/Razi/Anas).
- About: LeadershipSection (SpotlightCarousel) + CoreTeamSection. Homepage: compact HomepageLeadershipPreview (leaders only, links to /about#leadership).
- Carousel: active frame genuinely resizes (width 550ms); portraits use object-fit cover and re-crop; neighbours shingle; arrows, dots, keyboard (←/→/Home/End) and swipe; reduced-motion aware. No autoplay.
- Portraits are now real: transparent 1000×1250 WebP cut-outs in public/team/ (U²-Net human segmentation + YuNet face alignment), with themed CSS/SVG backgrounds behind them. Homepage preview reuses the same assets; Core Team still uses neutral placeholders. Biographies remain role-based.
- Portrait layer order: gradient → geometric linework → light/floor → transparent cut-out → corner mark; nothing over the face. `object-fit: cover` re-composes the cut-out as the frame resizes.
- Asset notes and regeneration details in public/team/README.md; theme metadata (`theme`, `photo`) lives in lib/leadership.ts.

## Phase update (multi-page build)
- Routes: / /about /programmes(+[slug]) /opportunities(+[slug]) /events(+[slug]) /fields(+[slug]) /partner /join /contact /privacy /terms. Layout owns MorphNavbar + Footer.
- Data: lib/site.ts (menu, programmes, events, fields, 12 DEMO opportunities). lib/data.ts still feeds homepage sections (merge later).
- FocusReveal (GSAP, measured word boxes, IO, resize/font re-measure, reduced-motion skip); used by SectionHead + PageHero + hero h1. MorphNavbar (Motion spring shell, layoutId indicator, Esc/outside-click, mobile accordion overlay).
- Forms validate client-side only (no backend until Supabase stage). metadataBase is a PLACEHOLDER domain.
- NOT done: programme carousel on home, picture reel photos, page transitions, image reveals, per-page unique compositions beyond tinted heroes, Supabase/admin, submit-an-opportunity form.
