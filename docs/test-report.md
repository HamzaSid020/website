# Test Report: redesign v2 (2026-12-07)

These tests ran against `npm run build` and `astro preview` at `/website/`, using Python Playwright (Chromium) with axe-core 4.10.

Pages tested:
- `/website/`
- `/website/projects/ecommerce-analytics/`
- `/website/projects/meditrack/`
- `/website/projects/liveops/`

## Results

| Check | Result |
|---|---|
| Build (`astro check` + build) | 0 errors, 0 warnings, 4 pages |
| Screenshots: desktop 1440, tablet 820, mobile 390, light and dark, all 4 pages | Captured and reviewed (48 images) |
| Horizontal overflow, all pages, sizes and themes | None. Only the diagram scrolls sideways on small screens |
| Console errors and page errors | None |
| axe-core (WCAG 2.0/2.1/2.2 AA + best practice): 4 pages × 2 themes × 2 widths, all `<details>` open | 0 violations |
| Home section order (hero, highlights, projects, experience, toolkit, certifications, lab, about, testimonials, contact) | Pass |
| Nav links land below the sticky header (contact is the last section and lands at maximum scroll) | Pass |
| Theme toggle and persistence across reload | Pass |
| Skip link is the first tab stop | Pass |
| Card → case study → next-project pager → breadcrumb back to `/website/#projects` | Pass |
| Diagram: one tab stop, arrow keys / Home / End move between components, connections highlight, live caption updates | Pass |
| Diagram: tap on a touch device traces a component | Pass |
| Mobile menu: opens and focuses, Escape closes, link navigates and closes | Pass |
| Tap targets under 24 px (mobile) | None |
| Content visible with JavaScript disabled | Pass |
| Links and images on all pages (GitHub, Credly ×4, LinkedIn, YouTube ×2, CodeSignal, CCNA, resume, assets) | All 200 |

## Before and after

The original build was captured at the same sizes before any change.

| Weakness in the original | Change |
|---|---|
| Hero was text only and listed seven target job titles | Split hero with portrait, role, location, availability, CTAs and four verified metrics |
| A heading column on the left of every section made the page read like documentation | Headings above full-width content, alternating section bands, panels |
| Three long case studies on the home page | Three preview cards with real visuals; the full write-ups moved to case-study pages |
| Skills were plain lists | Domain cards with logos, marked by evidence level (work, projects, working knowledge) |
| Certifications had no badges, and training was mixed into the same area | Official Credly badge images, verify buttons, and training badges kept separate |
| Phone, Instagram and Facebook were public | Removed. Email, LinkedIn and GitHub remain |

## Refinement pass (after the first redesigned screenshots)

- **Project cards:** metric values sat on different baselines, so they are now top-aligned. Status lines started at different heights because the visual rows stretched; the visual row now keeps its own height.
- **E-Commerce card:** the full architecture drawing was illegible at card size. The card now uses a crop of the same drawing, and the full drawing stays on the case page.
- **MediTrack case page:** the sign-in screenshot filled the full width and overwhelmed the page. It is now capped at 46 rem; only the architecture drawing is full width.
- **Mobile:** the metrics went from four stacked rows to a 2×2 grid, and the portrait is narrower (about 300 px shorter).
- **Tablet:** the horizontal card images cropped from the centre. They now anchor to the top-left, so the logo and entry point stay visible.
- **Small screens:** training links rendered as 20 px inline boxes and are now at least 24 px tall.
