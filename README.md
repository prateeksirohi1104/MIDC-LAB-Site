# Python for AI/ML — 5-Day Crash Course

Single-page static site for the *Python Programming for AI/ML* crash course, organized by **MIDC Lab** (Machine Intelligence and Distributed Computing Lab), Department of Computer Science & Engineering, NIT Agartala.

**File:** `python-aiml-crash-course.html` — one self-contained HTML file (HTML + CSS + JS inline, no build step, no dependencies to install).

## Quick start

Just open the file in a browser:

```bash
open python-aiml-crash-course.html      # macOS
start python-aiml-crash-course.html     # Windows
xdg-open python-aiml-crash-course.html  # Linux
```

Or serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/python-aiml-crash-course.html
```

No npm install, no framework, no server-side code required — it's pure static HTML.

## What's on the page

| Section | Content |
|---|---|
| Nav | Sticky pill navbar with links + "Register Interest" CTA |
| Hero | Headline, dates/time/venue, animated typing terminal, floating badges |
| Ticker | Scrolling marquee with key facts |
| Why join | 4 outcome cards |
| About | Course description + quick stats |
| Highlights | 7 curriculum topic cards (incl. Robot Walk closing demo) |
| Schedule | Day 1–5 date strip (22–26 Oct 2026, 11 AM–2 PM) |
| Who can attend | Audience chips (students, faculty, researchers, enthusiasts) |
| Prerequisites | "No experience needed" callout |
| Led by | MIDC Lab framing (no individual mentor names — none were provided) |
| FAQ | 5 accordion questions, answered from confirmed course facts |
| Register | Closing CTA + organizer strip |
| Footer | Copyright + course name |

## Editing content

Everything lives in one file — search for these anchors to update:

- **Dates / time / venue** → `.meta-row` (hero) and `#schedule` (day cards)
- **Curriculum topics** → `.hl-grid` cards under `#highlights`
- **Audience list** → `.aud-list` under `#attend`
- **FAQ answers** → `.faq-item` blocks under `#faq`
- **Terminal code snippet** → `lines` array near the bottom `<script>`
- **Ticker text** → `tickerItems` array in the same `<script>`

## Design tokens

Colors, radii, fonts and shadows are all defined as CSS custom properties at the top of the `<style>` block (`:root { ... }`), so the whole palette can be restyled by editing that one block — no need to hunt through individual rules.

- **Fonts:** Plus Jakarta Sans (headings/display), Inter (body), IBM Plex Mono (code/labels) — loaded from Google Fonts
- **Accent gradient:** `#6D5EF0 → #3B82F6` (indigo → blue)
- **Dark panels:** `#0E1630` (nav, terminal, footer, dark sections)

## Known gaps / things to confirm before publishing

- **Registration link** — the CTA currently scrolls to the organizer info block; there's no live registration form/link wired in yet. Swap the `href="#register"` / `href="#top"` on `.btn-primary` and `.cta` elements for a real form URL or `mailto:` once available.
- **Course fee** — not stated anywhere; the reference design implied "Free" but that wasn't confirmed, so no pricing claim is made on the page.
- **Mentor names** — not provided, so the "Led by" section describes MIDC Lab generally rather than naming instructors.

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (disables typing/ticker/reveal animations)
- All interactive elements have visible `:focus-visible` outlines
- No external JS libraries — total page weight is just the HTML file + two Google Fonts requests
