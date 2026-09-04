# Meridian Pathways

Marketing and admissions site for Meridian Pathways — MBBS admissions guidance for
Pakistani students applying to Hebei North University, China.

Next.js 16 (App Router) · TypeScript · Tailwind v4 · shadcn/ui

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

---

## ⚠️ Before you publish: fill in the unverified content

Every unconfirmed fact renders on the page with a **dashed amber outline**. That is
deliberate — it makes it impossible to accidentally publish a fee or requirement that
nobody has checked.

All of it lives in one file: **`src/content/program.ts`**

```ts
duration: unverified("Typically 6 years, including an internship year"),
```

To publish a value, replace it with the confirmed detail and mark it verified:

```ts
duration: { value: "6 years, including a one-year internship", verified: true },
```

The amber marker disappears automatically.

**What still needs verifying:**

| Item | Where |
|---|---|
| University overview and status | `hbnu.overview` |
| Programme duration and structure | `hbnu.duration` |
| Medium of instruction | `hbnu.medium` |
| Intake dates and deadlines | `hbnu.intake` |
| Eligibility criteria (6 items) | `hbnu.eligibility` |
| Tuition, accommodation, living costs | `hbnu.fees` |
| Scholarship schemes and criteria | `hbnu.scholarship` |
| Official university URL | `src/lib/site.ts` → `university.officialUrl` |
| Live domain | `src/lib/site.ts` → `url` |

**Do not publish figures for fees, PM&DC/PMDC recognition, MDCAT requirements or
scholarship amounts until they are confirmed in writing against official university
or regulatory sources.** Students and their families make irreversible financial
decisions on this page.

The **About → Team** section is an empty placeholder by design. Add real people with
real roles, or leave it out.

---

## ⚠️ Lead capture is currently stubbed

`src/app/api/leads/route.ts` validates submissions server-side and appends them to
`.leads/leads.jsonl` (gitignored). **Nothing is emailed or stored anywhere else yet.**

Uploaded documents are **discarded** — only filename and size are recorded. Wire up
object storage before telling students to upload passports.

To go live, add one of these where the route is marked:

- **Email** — `npm i resend`, send to the admissions inbox
- **Database** — `npm i @supabase/supabase-js`, insert into a `leads` table
- **CRM** — POST to your CRM's intake endpoint

---

## The funnel

The site is built around one deliberate distinction:

```
Visitor → Free Assessment → Qualified Lead → Counselling → Application → Admission
```

- **`/free-assessment`** — short, exploratory, no passport details. The primary CTA
  everywhere on the site, and the only accent-coloured button on any screen.
- **`/application`** — full legal details, for students who have decided to proceed.
  Deliberately **not** in the main navigation and `noindex`ed, so it stays a
  post-counselling step rather than a landing page.

## Design system

Defined once in `src/app/globals.css`.

The name is the design. A meridian is a line of longitude, and the business
moves students along one — Lahore at 74.3°E to Zhangjiakou at 114.9°E. So the
page is built on a graticule:

- **The rail** — a hairline runs the full height of every page in the left
  margin, ticked where each section begins. It is drawn by `.rail-track` /
  `.rail-line` / `.rail-tick`; the vertical padding lives on `.rail-track` so
  consecutive sections' rails meet edge to edge and read as one line. Below
  `lg` the gutter would eat the measure, so the whole apparatus collapses and
  the eyebrow returns above the title.
- **The meridian scale** — the hero states the real 40.5° span
  (`src/components/site/meridian-scale.tsx`), drawn as a chart scale with a
  hollow origin and a filled destination. The rail terminates in the same
  filled mark at the foot of the closing CTA band: the line arrives.

Tokens:

- **Accent** — lapis, OKLCH hue 265. One accent, primary actions only.
- **Amber is reserved.** It belongs to the unverified-fact marker and is never
  used as a brand colour — if the palette ever drifts warm, that signal breaks.
- **Neutrals** — warm limestone ramp, hue 92. `--muted-foreground` sits at
  4.7:1 on paper rather than the usual too-light grey.
- **Graticule** — `--rail` / `--rail-strong`, lighter than `--border`: these
  are drawn lines on a chart, not edges between surfaces.
- **Type** — Archivo (display, set on its *width* axis at `font-stretch: 118%`
  rather than by weight) + IBM Plex Sans (body) + IBM Plex Mono (coordinates,
  degrees, stage numbers, eyebrows — everything measured).
- **Radius** — 4px (`--radius: 0.25rem`).
- **Elevation** — border-led. Shadows are shallow and hue-tinted; nothing
  should look like it floats.
- **Motion** — one orchestrated page-load sequence in the hero (`.rise`,
  `.meridian-draw`), not scattered effects. Every animation ends on the resting
  state, so `prefers-reduced-motion` collapsing the duration leaves the page
  correct rather than blank.
- **Dark mode** — fully tokenised; not an inversion. No theme toggle is
  exposed yet.

Change the accent by editing `--primary` / `--ring`. Everything inherits.

## Structure

```
src/
├── app/                     one directory per route
│   └── api/leads/route.ts   form intake (stubbed)
├── components/
│   ├── site/                header, footer, sections, CTA band
│   ├── forms/               field primitives + the two forms
│   └── ui/                  shadcn components (edit these directly)
├── content/program.ts       ← ALL COPY AND FACTS LIVE HERE
└── lib/
    ├── site.ts              contact details, nav, CTA
    └── schemas.ts           form validation (zod)
```

Contact details, navigation and the primary CTA are in `src/lib/site.ts` — change a
phone number there and it updates everywhere.

## Adding a university later

The structure already anticipates this. `/study-mbbs-in-china` has an "Available now"
section built as a list, not a hardcoded single entry. Add a route under
`src/app/<university>/`, extend `src/content/`, and add a card to that section.

## Tests

```bash
npm test          # full Playwright suite (desktop + mobile Pixel 7)
npm run test:ui   # interactive runner
```

`npm test` builds the app and runs against the **production** output, not the dev
server. It uses your installed Google Chrome (`channel: "chrome"`), so there is no
browser download step.

**112 tests, covering:**

| Area | What is asserted |
|---|---|
| Both forms | Driven through the real UI — empty submit blocked and never POSTed, field errors appear on blur (not while typing), full valid submission with a file attachment reaches the success state with a 200 |
| Every page | 200 response, exactly one `h1` |
| Responsive | No horizontal overflow at 320px and 390px |
| Accessibility | Valid heading order, every control labelled, **no control labelled twice**, all links/buttons named, visible focus indicator |
| Navigation | Mobile menu opens and navigates; unknown route renders the 404 |
| Funnel integrity | `/application` stays out of the sitemap, disallowed in robots, and `noindex` |
| Contact | Every channel points at the correct WhatsApp/email/social target |

The duplicate-label assertion exists because it caught two real bugs: the yes/no
question labels were attached to a single radio instead of the radiogroup, and
every file input announced itself as "Choose file" instead of its document name.
