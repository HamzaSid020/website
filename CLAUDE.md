# Portfolio Redesign — Project Brief

Personal portfolio website for Hamza Siddiqui, hosted on GitHub Pages.

- Live site: https://hamzasid020.github.io/website/
- Latest resume: `assets/docs/Hamza_Siddiqui_Resume.pdf` (source of truth for professional info)
- Working branch: `portfolio-redesign` (main branch: `main`)

## Working on the code

- `npm run dev` / `npm run build` (runs `astro check` first) / `npm run preview` → http://localhost:4321/website/
- Content lives in `src/data/portfolio.ts`; diagrams in `src/data/diagrams.ts` (coordinates are SVG units; default node 170×58).
- Design rules: `docs/design-plan.md`. Phase 1 analysis: `docs/redesign-plan.md`.
- Playwright: no MCP server here; use Python Playwright (`python -I script.py`) against the preview server.
- Legacy site files (root `index.html`, `index1.html`, `inner-page.html`, `project-details.html`, `assets/`, `forms/`) are not part of the Astro build; removal pending user OK.

## Roles Claude should take

Senior frontend engineer, UI/UX designer, cloud architect and technical recruiter.

## Primary objective

A premium, professional portfolio that helps Hamza get hired in **Canada** as:

- Cloud Engineer
- DevOps Engineer
- Cloud Support Engineer
- Site Reliability Engineer
- Cloud Operations Engineer
- AWS Data & Analytics Support Engineer
- Application Support Engineer

## Hard rules

- **Never fabricate** metrics, experience, certifications or project capabilities. Use only what is in the resume, repo or live site.
- Preserve all accurate professional information from the current site and resume.
- Work on a separate Git branch. **Do not push or deploy to production without explicit approval.**
- Must stay compatible with GitHub Pages / static hosting. No unnecessary backend dependencies.
- Avoid generic AI-looking designs, excessive gradients, unnecessary animations and exaggerated marketing language.

## Decisions (2026-12-07)

- Stack: **Astro + TypeScript + Tailwind CSS**, static build for GitHub Pages at base `/website/`.
- **Drop every metric not on the resume** (no 25%/30%/35%, 500+ users, 5+ systems, 10+ scripts, 15+ bottlenecks, "financial").
- Drop the Bright Network internship. Drop non-technical courses (Smart Serve, scuba, Use of Force, first aid, fundraising, etc.).
- Keep Instagram (https://www.instagram.com/hamz.sidd/) and Facebook (https://www.facebook.com/HamzaSiddiqui020) links, low-key (footer/contact), not hero.
- Location: Mississauga, ON (per resume).
- Contact: **email link only** (no form). Testimonials: not decided; leave them out until the user says otherwise.
- User confirmed: MediTrack repo = Maverics-Seneca/Capstone-Project; E-Commerce repo = HamzaSid020/aws-ecommerce-analytics; LiveOps has **no repo**.
- Credly (public URLs, verified 2026-12-07):
  - SAA-C03: https://www.credly.com/badges/fb1f4e97-91ff-4c94-abb4-361eaed54591
  - Cloud Practitioner: https://www.credly.com/badges/073eace6-cf03-4814-86ed-96c3c0fe1a50
  - c3e6c4f3-d465-4e33-b6c9-60cd58c6ac42 is "AWS SimuLearn – Solutions Architect" (training badge), NOT Agentic AI. Agentic AI Foundations link still needed.
- Project sources:
  - E-Commerce Analytics: https://github.com/HamzaSid020/aws-ecommerce-analytics (Terraform is the source of truth for claims)
  - MediTrack: https://github.com/Maverics-Seneca/Capstone-Project. A **team** Seneca capstone (5 contributors) on Azure AKS + ACR + Firebase. Demo videos on YouTube `dkDvUmeWc_s`, `Yfp7UqUJ9O4`.
  - LiveOps: resume calls it a "concept"; describe it only that way. The screenshots in `assets/img/project/liveops/` look like a Dematic-era RFC/release tool (2023), so don't use them without the user's confirmation.

## Tools to use

- `frontend-design` and `ui-ux-pro-max` skills for all design decisions.
- Playwright MCP for visual inspection and testing.

## Phase 1 — Analysis

- Inspect the repository and live website.
- Read the latest resume in the project folder.
- Identify design, content, performance, responsiveness and SEO weaknesses.
- Produce a redesign implementation plan.

## Phase 2 — Design

- Dark and light mode
- Premium typography
- Subtle animations
- Responsive layouts
- Clean navigation
- Professional technology icons
- Consistent design language
- Minimal visual clutter
- Excellent accessibility

## Phase 3 — Content (required sections)

1. Professional hero section
2. About me
3. Technical skills categorized by domain
4. Professional experience timeline
5. Featured cloud engineering projects
6. AWS architecture diagrams
7. Certifications and verification links
8. Education
9. GitHub and LinkedIn links
10. Downloadable resume
11. Contact information

Featured projects: **E-Commerce Analytics Platform**, **MediTrack**, **LiveOps Dashboard**.
For each: problem, architecture, implementation, technologies, automation, security considerations, outcomes.

## Phase 4 — Engineering

- Evaluate the current stack and recommend retaining it or migrating to React + Tailwind CSS + TypeScript (+ suitable UI components).
- Reusable components, maintainable code.
- Optimize for SEO, accessibility, mobile responsiveness and performance.

## Phase 5 — Testing (Playwright)

- Inspect on desktop, tablet and mobile; capture screenshots.
- Test navigation and interactive elements.
- Identify and fix visual inconsistencies.
- Check broken links and console errors.
- Run the build and verify the site works.
