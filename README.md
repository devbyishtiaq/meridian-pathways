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

Defined once in `src/app/globals.css`:

- **Accent** — deep teal, OKLCH hue 195. One accent, used only for primary actions.
- **Neutrals** — warm ramp, hue 75. Paper-toned rather than the default cool gray.
- **Type** — Instrument Serif (display) + Inter (body/UI).
- **Radius** — 6px (`--radius: 0.375rem`).
- **Elevation** — border-led, with two-layer hue-tinted shadows for floating elements.
- **Dark mode** — fully tokenised; not an inversion (accent chroma reduced, elevation
  goes lighter rather than shadowed). No theme toggle is exposed yet.

Change the accent by editing `--primary` / `--ring` in `globals.css`. Everything
inherits.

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
