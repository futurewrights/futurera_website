# Future Wrights — Design Context

This file is the source of truth for the website's design direction. It has two parts:

- **Part A — Master Design Prompt:** the original brief, captured verbatim.
- **Part B — Implementation Status & Decisions:** a living log of what we've actually
  built, where we've deviated from the brief (and why), and what's pending.

Keep Part B updated as the design evolves.

---

# Part A — Master Website Design Prompt

## 1. Project
Redesign the website for Future Wrights (futurewrights.ai), an AI education company for
high school students (Grades 9–12, ages 13–17).

## 2. Brand Positioning
- **Mission:** Help high school students enter the AI era as creators, not passive
  consumers.
- **Core message:** "Students should enter the AI era prepared — not surprised."
- **What students gain:**
  - Deep understanding of AI
  - Real, shippable AI projects
  - Future-ready thinking and confidence before university
  - Creative and entrepreneurial mindset
- **What this brand is NOT:** a coding bootcamp, a STEM summer camp, a tutoring service.

## 3. Audience
- **Primary:** High school students, Grades 9–12, ambitious and curious.
- **Secondary:** Parents evaluating meaningful, future-oriented education.
- Tone must work for both without talking down to teens or alienating parents.

## 4. Design Philosophy
The site should feel: **cinematic, intelligent, minimal, premium, confident, futuristic,
emotionally aspirational** — the way a modern Silicon Valley product launch feels.

**Reference aesthetic:** Apple, Linear, Arc Browser, OpenAI, Vercel, Stripe.

**Hard avoids:**
- Childish STEM-camp visuals (primary colors, cartoon robots, kids-with-laptops stock)
- Generic "learn to code" imagery
- Corporate education stock photography
- Heavy neon / cyberpunk
- Excessive gradients or glow
- Cluttered, busy layouts
- Cheesy AI imagery (humanoid robots, glowing brains, binary code rain)

## 5. Visual System

### Color palette
- Background: deep navy `#0A1B3D`
- Primary accent: soft gold `#F4C430`
- Secondary accent: cyan `#00E5FF`
- Neutrals: off-white text, subtle layered glass surfaces
- Verify contrast ratios for WCAG AA on all text combinations

### Typography
- A premium geometric sans for display (e.g., Inter Display, Söhne, or General Sans),
  paired with a clean body sans
- Generous line height, large display sizes, tight letter spacing on headlines

### Surfaces & effects
- Soft glassmorphism panels (low opacity, subtle blur)
- Layered glow used sparingly as emphasis, not decoration
- Floating AI-inspired UI elements (cards, status chips, prompt previews) as ambient
  detail
- Large spacing, lots of negative space

### Motion
- Subtle, purposeful — fade-ups, parallax on hero, micro-interactions on hover
- No bouncy or playful animation; cinematic, not cute

## 6. Page Sections

### 6a. Hero (Priority)
- **Headline** — pick one and commit:
  - "Prepare for the AI Era Before University."
  - "Real AI Education Built for What Comes Next."
  - "Where Students Rise to Meet the AI Era."
- **Subheadline** — covers: students build real AI projects · no prior experience
  required · mentorship, creativity, and future-ready skills.
- **CTAs:** Primary — Apply Now / Join Summer Program; Secondary — Explore Programs /
  View Student Projects.
- **Hero visual:** cinematic photography of high-school-age students (ambitious,
  intelligent, curious, diverse); realistic modern workspace (not a classroom);
  holographic AI UI overlays floating around the scene (prompt windows, project cards,
  chat snippets); collaborative, authentic teen energy — not posed. No robots, no clichéd
  AI imagery.

### 6b. Programs (to be detailed)
Anchor offerings, format, age groups, outcomes.

### 6c. Student Projects / Proof (to be detailed)
Showcase real work — chatbots, AI tools, study buddies — with student attribution.

### 6d. For Parents (to be detailed)
Outcomes, safety, pedagogy, tuition, FAQ.

### 6e. About / Why Future Wrights (to be detailed)
Founding story, philosophy, instructors, credibility markers.

### 6f. Footer / CTA band (to be detailed)
Newsletter, contact, social, secondary nav.

## 7. Copy Voice
- Confident, never hype-y
- Speaks to teens as capable adults-in-training, not kids
- Speaks to parents with substance, not buzzwords
- Short sentences. Strong verbs. No jargon walls.

---

# Part B — Implementation Status & Decisions

### Current design updates (2026-12-09)

- The homepage hero serves responsive WebP sizes of the original bootcamp photograph
  (`home_page_hero.jpeg`), from 480px to 2304px wide. On mobile the photo appears above
  the copy. The header scroll behavior is in `scripts/header-scroll.js`.
- The hero has the shared grain overlay at .10 opacity on desktop and .08 on
  mobile. Its dark scrim protects text contrast.
- Homepage section surfaces follow navy hero and ticker, sand program details,
  cream Why section, sand About section, magenta Summer showcase, sand FAQ,
  spectrum closing invitation, sand newsletter, and navy footer. The closing
  invitation shares its indigo, magenta and cyan gradient with the Team page.
- The homepage closing invitation pairs its live copy with a transparent
  abstract student illustration (`fw-think-build-lead-banner-v3.webp`) derived
  from the Possibility Garden visual language. The Team closing banner uses the
  folded-paper mentorship illustration (`fw-mentorship.webp`) on desktop.
- The first Possibility Garden graphic now uses `fw-possibility-garden-abstract-v3.webp`:
  its three abstract students have distinct hairstyles and varied warm skin
  tones, consistent with the closing invitation illustration.
- The March Bootcamp and Student Showcase closing banners pair a student’s pinwheel sketch with the working model (`fw-idea-to-life.webp`).
- The Summer Bootcamp closing
  banner uses the shared spectrum gradient and a small transparent folded-shape
  motif (`fw-banner-motif.webp`). The full Garden illustration remains in the
  homepage Why section, while the homepage CTA keeps its student illustration.
- The homepage uses one 256×256 coarser WebP grain tile at
  `assets/images/fw-grain.webp` (22,272 bytes). The tile sits behind content.
  The old SVG source was restored with the other non-home files and is unused.
- The March Bootcamp page now uses navy hero and footer; sand learning,
  reflections, and completion sections; cream projects, curriculum, and FAQ;
  a magenta student-work showcase; and the shared spectrum CTA. Its navigation,
  copy, media, and links are unchanged. Page-specific styling is in
  `styles/bootcamp-march.css`.
- The Contact page uses the same navy hero, cream form section, cream card frame,
  sand newsletter, navy footer, and shared grain. Its Google Form embed and
  navigation are unchanged; the form's internal theme remains Google-controlled.
  Page-specific styling is in `styles/contact.css`.
- The shared `styles/site.css`, `styles/brand.css`, and `styles/footer.css` remain
  unchanged. `styles/surfaces.css` supplies the shared surfaces and CTA treatment
  to Home, Team, March Bootcamp, Contact, Summer Bootcamp, and Student Showcase.

### Homepage — warm surface brief (2026-12-09)

- The latest attached brief is applied to the homepage only, as explicitly requested
  in chat. Other pages and shared `site.css`, `brand.css`, and `footer.css` are unchanged.
- `styles/home.css` defines the new tokens once in `:root`, with homepage-scoped aliases
  for shared components. Cream `#FFFEF8` and sand `#F4F1E8` replace the homepage's cool
  lavender and off-white. Navy remains `#0A1B3D`; gold remains `#F4B400` with `#E0A500`
  hover, `#856000` small text, and `#B07D00` large display emphasis.
- Reusable navy, magenta, light and sand surface classes provide foreground and texture
  roles. Hero, trust strip and footer are navy. Summer 2026 proof is the one magenta
  section, using the prescribed berry/violet/plum gradients and midnight-to-indigo
  foundation. Program details, the vision illustration, closing invitation and newsletter use sand;
  the FAQ uses cream. Keeping the final CTA light is a deliberate choice.
- Teal is limited to small accents on light surfaces; dark surfaces have no teal glow
  or teal text. Headings use General Sans and retain all previous sizes. Body/UI is Inter.
- Cards, illustrations and the showcase action have solid cream backing and a shared
  corner-radius token. Existing abstract artwork and authentic proof imagery remain.
- Hero location spacing and the two trust-strip comma gaps are fixed. Aside from those
  small fixes, copy, links, section structure, video, forms and responsive sizes remain.
- Verification: homepage CSS has no literal hex/RGB colors outside `:root`; legacy shared
  styles retain their existing literals to avoid changing other pages. Token text pairs
  pass AA (large display gold uses the large-text threshold). Sampling 40,401 points of
  the magenta gradient, including worst-case grain, gives minimum body contrast 7.07:1;
  a conservative navy glow bound gives 8.57:1. Browser and native preview were unavailable:
  375/768/1440px responsive rules were reviewed, but rendered viewport checks remain pending.

### Homepage — joyful, premium palette and texture (2026-12-09)

- The client's latest direction uses four main brand colors for the homepage: midnight
  navy `#0A1B3D`, FW gold `#F4B400`, cyan `#35C4D5`, and orchid magenta `#C64B9B`.
  The former cool section shades and slate `#525A73` supported the palette as
  neutrals. Indigo is no longer a separate UI token or brand accent; purple tones in
  the existing illustration are tonal variation. This supersedes the earlier
  three-color and lavender-surface rules. General Sans / Inter and button shape remain.
- `styles/home.css` owns the homepage palette and layouts, replacing its inline style
  block. Theme variables are scoped to `body.home`; other pages have not been migrated.
- Hero: abstract navy/cyan color clouds with a restrained magenta edge and a
  coarse, matte grain overlay with restrained contrast and 28% opacity, softened after
  client feedback that the initial coarse treatment was too strong.
  Student-work section uses navy/magenta with a restrained cyan glow.
  `assets/images/fw-grain.svg` supplies the reusable texture on a decorative layer,
  independently of foreground copy and controls.
- Program details, FAQs and the mission/vision section formerly used a cool lavender-gray
  backgrounds and soft-white cards, replacing the earlier cream at the client’s request. The closing invitation uses a light atmosphere; the footer uses navy.
  Gold continues to identify primary actions. Deep gold `#856000` and deep teal
  `#07677C` provide readable colored text on light surfaces.
- The Possibility Garden illustration sits beside the mission/vision content:
  young makers cultivate geometric blooms, representing ideas and capabilities growing.
  The page loads the updated abstract v2 as a lazy 1200×800 WebP; source PNGs and
  generation prompts are retained. Lighthouse imagery is not part of the concept.
- Editorial illustrations share faceless geometric characters, simplified sculptural
  forms, restrained shading, the FW palette, and softened matte grain. The Garden's
  characters now match the abstract Idea Workshop; detailed portrait characters are
  superseded. Keep this visual language consistent in future graphics.
- Mission/vision uses equal-width columns with shared top and bottom edges and no
  extra inner width limit. The right column has two equal-height cards; the illustration
  anchors the bottom of the left column. Below 900px the introduction and illustration
  fill one row, followed by side-by-side cards; below 560px the cards stack naturally.
- Existing program details, navigation, student video, real student photography, FAQs,
  application links and newsletter behavior are retained. Mobile layouts stack the
  content and illustration naturally; the existing reduced-motion rules still apply.

### March 2027 application entry (2026-11)

- The Apply page uses the course page’s textured navy background with introduction and
  a gold Google Forms action on the left, with a cream program-details card on the right
  (roughly 55/45). The hero uses the same 1180px content width as the course hero.
  Keep the back link above the gold label, with a white heading and light introductory text.
- The details card matches the course information box’s radius, padding, gold icons and
  thin dividers. Show morning and afternoon times on separate lines and keep tuition bold.
  On phones the order is introduction, details, action, steps, policy links, footer.
- Keep the shared navigation and footer. The header’s Start application button links
  directly to Google Forms. Omit the newsletter, promotional banner and full-height hero.
- Below the hero, use a sand background, a centred “What happens next” heading and three
  cream step cards with gold number circles. Gold arrows connect the cards, pointing down
  when they stack on smaller screens. Cards and the understated policy/contact strip
  share the course page’s 1080px card-grid width. Refund and privacy links open the relevant
  answers on the March course page, below the header.
- Start application buttons follow the shared primary-button treatment, without a trailing arrow.

**Branch:** `redesign` (isolated; the minimal site on `main` is untouched).
**Scope so far:** Hero section on `index.html` only, as a proof of the visual language.
**Isolation:** all new styles are scoped under `.fw-*` classes in an inline `<style>`
block on `index.html`, so the rest of the site is unaffected until approved.

### Design system — LOCKED (2026-05)
Decided with the client; **to be applied to the rest of the site later** (this turn only
records the decision).

- **Theme:** dark navy is used for the **hero** and the **"Why Future Wrights" pillars
  section** (a deliberate dark band); the rest of the site stays **light/clean** (the
  existing white / lavender-surface look). Dark navy is used as accent bands, not rolled
  out to every section. (Originally "hero-only"; revised when the dark Why-Future-Wrights
  section was added.)
- **Typography (roll out site-wide):** **General Sans** for display/headings, **Inter**
  for body. Currently the site is Inter-only — the rollout adds General Sans to headings
  on every page (works on both light and dark sections).
- **Colors:** three only — navy + gold + cyan.
  - **Gold scale (one gold, two tones + a hover) — do not add more golds:**
    - `#F4B400` — bright **brand/logo gold**: fills/buttons, glow, and text/accents **on
      dark** backgrounds (hero). Also used for soft tints via `rgba(244,180,0,…)`.
    - `#b8860a` — **deep gold**: all gold **text & icons on light** backgrounds (passes
      WCAG AA). (Consolidated `#d6a51a` into this.)
    - `#D19A00` — button **hover** state only.
  - **Cyan = secondary accent** `#00E5FF` (bright, on dark). On **light** backgrounds use the
    deeper teal tones `#1192ad` / `#0e8fa8` / `#12a5c4` for text/icons (bright cyan fails
    contrast on white).
  - **Cyan = secondary accent**: highlights, status dots, UI chips, links — mainly on the
    dark hero. ⚠ On light backgrounds `#00E5FF` fails contrast for text/borders; use a
    deeper teal there, or keep cyan to small fills/glows only.
  - Dark-hero palette: bg navy `#0A1B3D` (+ deep `#050e1c`), text off-white `#F5F7FB` /
    muted `rgba(245,247,251,.62)`, glass surfaces `rgba(255,255,255,.05)` + hairline
    borders `rgba(255,255,255,.13)`.
  - Light-section palette: keep the existing tokens (white / `--surface` lavender / `--ink`
    text), with gold as the shared accent.
- **Rollout note:** when applying later — (1) load General Sans on all pages and set
  headings to it; (2) standardize gold/cyan accent usage; (3) retire the conflicting
  `tokens.css` (navy/Fraunces) vs `site.css` (slate/Inter) palettes in favor of this one.
- **Buttons — LOCKED (2026-05):** one button system across the site.
  - **Shape:** rounded-rect, **14px** radius (`--radius-btn`). No pills.
  - **Primary** (`.btn-primary`; `.btn-accent` is a gold alias): solid brand gold `#F4B400`
    + near-black/navy text (`--ink`), soft gold drop-shadow. (`.btn-primary` was flipped
    from slate `#353447` to gold.) Primary labels have no trailing arrow.
  - **Secondary** (`.btn-ghost`): transparent + 1px outline — ink on light, white on dark
    (`.section--dark`, hero). Shared across all pages in `styles/brand.css`, with a
    `.btn__label` and a decorative `.btn__arrow` pointing right.
  - **Hover (all):** lift `translateY(-2px)` + shadow **deepens**; **no color change** on the
    primary (gold stays gold — not the old darken-to-`#D19A00`). Removed the
    `.final-cta`/`.article-cta` darken-on-hover overrides.
    Secondary hover/focus changes the text and outline to cyan on dark backgrounds
    or deep teal on light backgrounds, with a cyan glow and a 3px arrow movement.
    Reduced-motion preferences disable the lift and arrow movement.
  - **Nav CTA** (`.btn-chip`): same 14px shape; translucent-white over the dark hero,
    flips to gold primary when the header turns solid on scroll.
  - **Hero CTAs** reuse `.btn` via a `.fw-hero .btn` scope (larger 16px/15×30, dark-bg ghost
    with a cyan-glow hover). The old `.fw-btn*` classes were **retired**.
  - **Legacy pages:** `for-partners.html` / `industry-track.html` retain their local
    primary-button styles; their secondary buttons use the shared brand styles.
- **Headline keyword emphasis — LOCKED (2026-05):** ONE device — a **solid gold word**
  (never a highlighter on headlines). Reusable `.gold-word` class: deep gold `--gold-ink`
  `#b8860a` on light sections, bright `--brand-accent` `#F4B400` on dark (`.section--dark`).
  Applied: hero "AI era", Why Future Wrights "gap" + "future.", Why it matters "careers",
  Ecosystem "Creation". The gold **highlighter-marker** (`.hl-gold`) is reserved for
  emphasis inside **body/paragraph** text only (e.g. the stats conclusion). (Hero `.grad`
  and `.vm-grad` predate `.gold-word` but render identically; migrate later for tidiness.)
- **Shared tokens added (`site.css`):** `--navy: #0A1B3D` (brand navy for headings/numbers
  on light) · `--gold-ink: #b8860a` (gold text/icons on light, AA) · `--radius-btn: 14px`.

### Visual system as built
- **Palette:** navy `#0A1B3D`, gold `#F4B400` (logo gold), cyan `#00E5FF`, off-white text
  `#F5F7FB`. Contrast verified: gold-on-navy ≈ 10.5:1, cyan-on-navy ≈ 11:1 (both pass
  WCAG AA). Rule: body text stays off-white; gold/cyan are for headlines, accents, and
  UI chips only.
- **Type:** General Sans (display, via Fontshare) + Inter (body). Headline uses tight
  tracking and `clamp()` sizing.
- **Hero background:** radial navy gradient with soft gold + cyan glow orbs and a masked
  grid texture. Hero extends up behind the sticky header (`margin-top: -95px`) so the
  header blends into the navy.

### Decisions / deviations from the brief
- **Eyebrow:** "AI education for high schoolers." (uppercase, **cyan** `#00E5FF` + cyan dot
  — secondary accent, leaving gold for the headline emphasis).
- **Headline (style = "Refined"):** "Prepare for the **AI era** before your future career
  begins." — General Sans **Semibold 600**, **sentence case** (not all-caps), large
  **clamp(38px, 4.8vw, 60px)**, line-height 1.08, letter-spacing −0.02em (~720px column;
  forced breaks make three lines — "Prepare for the" / "AI era before your" / "future career
  begins."). **"AI era" in solid gold `#F4B400`** (not a gradient). Chosen over an all-caps "Impact" variant for the
  Apple/Linear premium feel. (Parked wordings: "…before university.", "…your
  future career.", "…university and work", original "AI education for high schoolers…".)
- **Lede / description:** "Most teens are AI consumers. Future Wrights helps high schoolers
  understand AI deeply, build real projects, and develop the creativity and confidence to
  lead the AI era — prepared, not surprised." Merges the consumer→creator hook
  (`EVIDENCE-BASE.md` §1) and "prepared, not surprised" with the reference mockup's three
  pillars (understand deeply · build real projects · creativity + confidence to lead). The
  longer "fluency, judgment, portfolio universities and employers expect" tail and the 80%
  Gen Z opener [1] are parked.
- **Hero CTAs:** "Book a 20-minute session" (primary, → calendar) + "See our programs"
  (ghost, → #ecosystem) — original CTAs retained.
- **Hero layout:** **text left, photo right** — copy (eyebrow/headline/lede/CTAs) on the
  navy at left; the student photo **fills the entire hero** (`object-fit: cover; inset:0;
  height:100%`) so it always covers the section at any viewport size, with a gentle radial
  edge-feather and a **left-weighted navy scrim** so the copy stays readable while the
  students show on the right. Tradeoff: cover zooms the students on tall/narrow viewports.
  NOTE: judge size/scrim in a real browser. A subtle bottom
  scrim grounds it. (Earlier iterations: full-bleed cover photo; two-column with a framed
  photo; floating AI-UI cards — all superseded.)
- **Photography:** hero student photo now in place —
  `assets/aa6ac14a0380591cfa7c419fdc7a30ea27c3f87fca74c6328f04c708aee7b1e3.png` (three
  diverse high-schoolers around a laptop, navy-toned with subtle data-glow). Matches the
  brief (cinematic, diverse teens, no stock clichés) and blends with the navy hero. Other
  sections are still text/color only.
- **Header behavior:** transparent on load so it blends with the hero navy (white logo +
  nav links visible); swaps to the white bar with dark nav on scroll (color change only).
  Right-side CTA = **"Summer Bootcamp"** → `bootcamp-summer-2026.html`.
- **Motion:** staggered fade-up on load, gentle float loops (on remaining elements), and
  subtle pointer parallax on the hero background. All disabled under
  `prefers-reduced-motion`.

### Pending / next
- [x] Real student photography for the hero — added (`assets/aa6ac14…png`).
- [ ] Decide whether to roll the navy/glass system site-wide or keep it homepage-only.
- [ ] Clean up now-unused floating-card CSS before committing.
- [ ] Sections 6b–6f still to be designed once the hero direction is locked.
- [ ] Reconcile on-page stats with `EVIDENCE-BASE.md` (single source of truth for claims).

### Related context files
- `EVIDENCE-BASE.md` — research/citations supporting all factual claims and stats.

### Change log
- **2026-05** — Established cinematic navy/gold/cyan direction; built hero proof on
  `redesign`; removed floating UI cards; set header to blend with hero on load and turn
  white on scroll; right CTA set to "Summer Bootcamp".
- **2026-05** — Explored an evidence-grounded hero message (consumer→creator headline +
  80% Gen Z lede from `EVIDENCE-BASE.md`), then reverted the headline to the original.
  Final: original headline + evidence-grounded **description/lede**.
- **2026-05** — Condensed the hero description to a tighter two-sentence version
  ("Most teens are AI consumers → Future Wrights turns high schoolers into builders;
  prepared, not surprised").
- **2026-05** — Re-added the "fluency, judgment, and portfolio universities and employers
  now expect" tail to the hero description.
- **2026-05** — Added the student hero photo on the right and switched the hero to a
  two-column copy-left / image-right layout.
- **2026-05** — Removed the photo frame and feathered its edges (radial mask) to blend
  into the navy; enlarged it and let it bleed toward the right edge.
- **2026-05** — Shifted the hero gradient highlight to the left (copy side) and darkened
  the image side so the hero background matches the photo's dark background; strengthened
  the photo's edge feather for a more continuous blend.
- **2026-05** — Built a reference-mockup hero (uppercase "PREPARE FOR THE AI ERA…"
  headline, 4-item feature row, three CTAs, two floating glass UI panels), then
  **reverted** it back to the original headline + evidence-grounded description + blended
  photo at client request. (Reference mockup kept on file for future reference.)
- **2026-05** — Switched the hero to a **full-bleed background photo** with a navy scrim
  and overlaid text (from the two-column copy-left / photo-right layout).
- **2026-05** — Set eyebrow to "AI education for high schoolers."; changed the headline to
  "Prepare for the AI era before university and work." (gold "AI era").
- **2026-05** — Merged the hero description with the reference subhead — consumer→builder
  hook + three pillars (understand deeply · build real projects · creativity + confidence)
  + "prepared, not surprised".
- **2026-05** — **Locked the design system** (see "Design system — LOCKED"): dark theme
  hero-only; General Sans (display) + Inter (body) to roll out site-wide; gold primary +
  cyan secondary accents. Rollout to other pages deferred.
- **2026-05** — Switched the gold to the **logo gold `#F4B400`** (from the brief's
  `#F4C430`) across the hero; matches the existing site brand gold.
- **2026-05** — Styled the hero headline **uppercase + bold** (General Sans 700,
  ~clamp 38–66px) to match the reference mockup; "AI era" → gold.
- **2026-05** — Headline forced to **three lines** and **font reduced** (clamp 32–54px),
  dropped "and work" to match the reference; **photo moved to the right, sized down and
  vertically centered** (heads aligned to the headline) and blended into the navy.
- **2026-05** — Headline ending changed to "…before your future career." (replacing
  "…before university.") to cover both university and work; kept to three lines.
- **2026-05** — Reduced headline font (clamp 28–46px) and added `white-space:nowrap` on
  desktop (relaxed on mobile) to lock the headline at exactly three lines.
- **2026-05** — Enlarged the hero photo (~56%→~68%) and softened the feather so it bleeds
  to cover the right side without making the students giant.
- **2026-05** — Widened the photo further (~92%) so it **bleeds across the page**, with the
  feather focal shifted right (~72%) to keep the left/text area clear.
- **2026-05** — Extended the photo to **full page width** (100%, edge to edge) and added a
  left-weighted navy scrim for text legibility.
- **2026-05** — Switched the hero photo to `object-fit: cover` (inset:0, height:100%) so it
  **always fills the whole hero at any viewport size** (no gaps on resize); gentler
  edge-feather; mobile fades it to ~0.45 opacity.
- **2026-05** — Headline updated to "Prepare for the AI Era before your future career
  begins." (3 lines; font trimmed to clamp 26–42px to fit the longer last line).
- **2026-05** — Adopted the **"Refined" headline style**: General Sans Semibold 600,
  sentence case, clamp 38–60px, −0.02em, natural wrap (dropped all-caps + forced 3 lines);
  widened the text column to ~720px.
- **2026-05** — Forced "AI era" to start line 2 (break after "Prepare for the") and made
  "AI era" **solid gold** instead of the gradient.
- **2026-05** — Began the design-system rollout to body sections: **"Why it matters"**
  aligned (light refine) — General Sans headings + stat numbers, unified
  gold `#F4B400`; added a global `--cyan` token to `site.css`. (Section stays light per the
  locked hero-only-dark decision.)
- **2026-05** — Reshaped the stat cards to a premium spec: radius-md, soft shadow, removed
  the gold top-stripe in favor of a short gold accent bar, left-aligned editorial layout,
  larger General Sans numbers, softer hover lift.
- **2026-05** — Added a dark **"Why Future Wrights"** section above Mission & Vision —
  headline ("AI is redefining the future. Education should *lead the way*.") + 4 pillars
  (Future-Ready Skills · Creative Problem Solvers · Mentorship That Matters · Confidence to
  Lead) with cyan icons in glass badges. Renamed the Mission/Vision eyebrow to "Our mission
  & vision". (Second dark band — revised the hero-only-dark rule.)
- **2026-05** — Explored consolidating Mission & Vision into the "Why Future Wrights"
  section (centered intro → glass cards → M&V two-column), then **reverted** to the separate
  layout: the dark Why Future Wrights pillars section (intro left, 4 pillars right) +
  standalone light **Mission & Vision** section (#about, eyebrow "Our mission & vision").
- **2026-05** — Rolled **General Sans** out to **all homepage section headings**
  (`.section-head h2`, `.mv-intro h2`) so heading type is consistent across every section
  (was mixed: some General Sans, some Inter).
- **2026-05** — Aligned the **Mission & Vision** cards with the premium spec: soft shadow +
  hover lift, short gold accent bar, removed the gold "splash" label backgrounds (clean
  uppercase kickers), General Sans card headings, refined 16px body.
- **2026-05** — Gave the **Why Future Wrights** section the hero's cinematic backdrop:
  navy radial gradient + masked grid texture + soft gold/cyan glow orbs (was flat navy).
- **2026-05** — Rebuilt the **Ecosystem** section from a client reference (light, gold +
  cyan): eyebrow "The Future Wrights ecosystem", 2-line headline, intro + a callout box,
  then a **4-step timeline** (01 Foundation/AI Labs · 02 Specialize/University+Industry ·
  03 Create/AI Studio · 04 Connect/community) with status badges, 4-up feature-icon grids,
  abstract UI-window mockups, a community card (dark) with a node cluster, and a 4-item
  bottom strip. AI Labs = gold, the rest = cyan. (Old `.eco-journey/.eco-stage/.eco-card`
  CSS in `site.css` is now dead — clean up before commit.)
- **2026-05** — Tried recoloring the Ecosystem section to the reference's full multi-accent
  palette (gold/violet/blue/teal + blue→violet headline gradient, light community card),
  then **reverted** to the gold + cyan version (AI Labs gold, the rest cyan, dark community
  card, plain headline) per client. Multi-color kept on file as an option.
- **2026-05** — **Removed the dark "Why Future Wrights" pillars section** entirely and
  renamed the **Mission & Vision** eyebrow to "Why Future Wrights" (that section keeps its
  "Filling the gap…" headline + vision/mission cards and the `#about` anchor). The `.fw-why*`
  / `.fw-pillar*` CSS in the index `<style>` is now dead — clean up before commit.
- **2026-05** — **Rebuilt the Vision & Mission section** from a client reference: centered
  header (headline "Filling the gap between school and the **future.**" with "future." in a
  blue→violet gradient; subhead with gold/blue/violet keywords), then two premium cards —
  **Our Vision (gold, telescope icon)** and **Our Mission (violet, puzzle icon)** — each
  with a pill badge, colored headline emphasis, description, and a 4-up feature-chip row.
  Kept the eyebrow "Why Future Wrights" (reference showed "Our Vision & Mission") and
  changed "curriculum"→"school" per the reference. Uses gold + violet/blue (multi-color)
  **for this section**. Old `.mv-*` CSS is now dead. Decorative line-art / gold underline
  swoosh omitted; feature-chip icons are approximations.
- **2026-05** — **Design-philosophy decision: stay with the 3-color system** (navy + gold +
  cyan), *not* the multi-color (violet/blue/teal) from the references — for premium
  Apple/Linear-style restraint and cross-section cohesion. Re-unified the **Vision &
  Mission** section accordingly: **Vision = gold, Mission = cyan/teal** (readable
  darker shades — `#1192ad`/`#0e8fa8`/`#12a5c4` — since bright gold/cyan are low-contrast
  on white); headline "future." set in solid gold `#b8860a`. (Rule of thumb: multi-color is
  only OK as a *consistent site-wide* program-color system, not section-by-section.)
- **2026-05** — **Gradient philosophy:** gradients are for **background depth/glow only**
  (hero navy gradient, glow orbs, faint card-surface tints) — **never gradient text**.
  Text emphasis uses **solid accent colors** (gold/cyan). Avoid loud multi-stop gradients
  and heavy glows (per the brief's hard-avoids). Converted the "future." gradient text to
  solid gold to follow this.
- **2026-05** — Added a second break so "future career begins." sits on line 3 (final
  3-line layout: "Prepare for the" / "AI era before your" / "future career begins.").
- **2026-05** — Cleaned the accumulated dead CSS/JS (floating AI cards, `.fw-why*`/`.fw-pillar*`,
  `.mv-*`, `.eco-journey/.eco-stage` blocks, hero-media parallax leftovers) and committed the
  redesign checkpoint to `redesign`.
- **2026-05** — **Vision & Mission polish:** both card headlines set **fully black** (removed
  the gold/teal emphasis spans); enlarged the card icons 48→**60px**; swapped the Mission
  icon from a single puzzle piece to a **4-piece jigsaw**; removed the feature-chip icons,
  then the chips entirely (client: icons "not clean").
- **2026-05** — **Reworked the "Why Future Wrights" (#about) section into a split layout:**
  intro on the **left** (eyebrow + headline + description, left-aligned, lightly sticky) with
  **Vision over Mission stacked on the right**; chips removed. Text kept simple/black with a
  **single gold highlight** — headline "future." + the three adverbs unified to deep gold
  `#b8860a` (dropped the gold/teal/gold mix). Confirmed gold-on-light stays `#b8860a` (the
  hero's `#F4B400` is the same gold, just the dark-bg tone; logo gold sampled = `#F4B400`).
- **2026-05** — **Locked the button system** (see "Buttons — LOCKED"): rounded-rect 14px,
  gold primary with navy text, lift −2px + shadow-deepen hover. Unified the hero `.fw-btn`
  into the shared `.btn` (`.fw-hero .btn` scope for size + dark ghost), flipped
  `.btn-primary` slate→gold, retired darken-on-hover overrides, nav CTA shape → 14px.
- **2026-05** — Mission graphic swapped to the client's `assets/puzzle.png` (3-piece teal),
  then trimmed/squared (749×698 → centered 620×620). Both V&M card graphics sized to a
  matching **80px**. Added a **staggered entrance** to Why Future Wrights (intro → Vision →
  Mission, ~120ms steps, reduced-motion safe).
- **2026-05** — **Aligned "Why it matters" with the 3-color system:** stat numbers slate
  `#353447` → brand **navy** `#0A1B3D`; gold eyebrow `#D19A00` → AA-safe **`#b8860a`**
  (site-wide for `.eyebrow.gold` on light); label `<em>` → navy; removed a dead
  `.stats-conclusion strong` rule. Added `--navy` / `--gold-ink` tokens.
- **2026-05** — "Read more" kept as a text-arrow link (correct tertiary hierarchy, not a
  CTA); polished its hover to a **navy** arrow-circle with a white arrow (light-bg variant).
- **2026-05** — **Locked headline keyword emphasis to a solid gold word** (`.gold-word`,
  see LOCKED note). Highlighted: Why it matters "careers"; Ecosystem "Creation" (Real-World
  stays black); Why Future Wrights "gap" + "future.".
