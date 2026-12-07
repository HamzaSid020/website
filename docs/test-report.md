# Phase 5 Test Report (2026-12-07)

Tested against `npm run build` and `astro preview` at `/website/` with Python Playwright (Chromium), axe-core 4.x and Lighthouse.

| Check | Result |
|---|---|
| Build (`astro check` + build) | 0 errors, 0 warnings |
| Horizontal overflow at 1440 / 820 / 390 px, light and dark | None |
| Console errors and page errors | None |
| axe-core (WCAG 2.2 AA + best practice): both themes, desktop/mobile, menu open, diagram traced | 0 violations |
| Lighthouse desktop | Performance 97, Accessibility 100, Best Practices 100, SEO 100 |
| Lighthouse mobile | Accessibility 100, Best Practices 100, SEO 100. Performance varied 70–88 between identical runs; a blank page also scored 73 on this machine, so re-measure with PageSpeed Insights after deploy |
| Mobile menu: open, focus first link, Escape closes and returns focus, link closes | Pass |
| Theme toggle and persistence across reload | Pass |
| Diagram trace on focus (highlight connections, live caption) | Pass |
| Nav and deep links land below the sticky header (smooth and reduced motion) | Pass |
| Content visible with JavaScript disabled | Pass |
| Skip link is first in tab order | Pass |
| Internal anchors / unnamed controls / duplicate IDs / images without alt | None |
| External links (GitHub, Credly x4, LinkedIn, YouTube x2, CodeSignal, Instagram, Facebook) | 200 |
| `shorturl.at/novxF` (CCNA) | Behind a Cloudflare bot check; verify manually |

## Fixed during testing

- Diagram `<title>` IDs duplicated project heading IDs (`meditrack-title`, `liveops-title`). Diagram IDs are now prefixed with `diagram-`.
- Project deep links landed 160 px down: the article scroll margin stacked with the page scroll padding. Removed the scroll margin.
- Tried `content-visibility: auto` for performance. Reverted: with smooth scrolling it sent nav links up to ~9,000 px off target.
- The sticky header's backdrop blur was replaced with a solid background (cheaper to paint).
- Added `src/icons/` so astro-icon stops warning on build.
