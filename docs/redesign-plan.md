# Portfolio Redesign — Phase 1 Analysis & Plan

Date: 2026-12-07 · Branch: `portfolio-redesign` · Live site = `main` @ `c1a1331`

## 1. What exists today

- **Live page:** a single hand-written `index.html` (55 KB, all CSS and JS inline). It's dark-only, uses a fixed sidebar and an animated particle canvas, and loads Syne, Outfit and JetBrains Mono from Google Fonts plus Bootstrap Icons from a CDN.
- **Leftovers from the old BootstrapMade template**, none of which the live page uses:
  - `index1.html`, `inner-page.html`, `project-details.html`
  - `assets/js/main.js`, `assets/css/style.css`, `assets/data.json`, `assets/scss/`
  - `assets/vendor/` (13 MB, jQuery and others)
- **Images (40 MB):** 29 MB of this is school-era education photos (primary, middle and high school). Credential images are 2.9 MB, project screenshots 5.7 MB and testimonial photos 0.5 MB.
- **Resume:** `assets/docs/Hamza_Siddiqui_Resume.pdf` is the source of truth. It has uncommitted changes in the working tree.
- **Branches:** `main`, `dev` (`9645e06`) and `portfolio-redesign`.

## 2. Weaknesses found

### Content accuracy (highest priority for a recruiter)

The live site disagrees with the resume, and some of its claims would not hold up in an interview.

| Issue | Live site | Resume |
|---|---|---|
| AWS certifications | **Missing entirely** | SAA-C03 (valid to May 2029), Cloud Practitioner (valid to Sep 2027), Agentic AI Foundations (Apr 2026) |
| "Certifications" section | Seneca/Conestoga **course names** shown as certifications | Not certifications |
| Opentech Solutions (Jan 2025 – Present) | **Missing** | Current role |
| Metrics | "25% visualization clarity", "30% data accuracy", "35% query performance", "500+ users", "5+ legacy systems", "10+ scripts", "15+ bottlenecks" | None of these appear |
| Domain | "financial applications / financial analytics" | Not stated |
| MediTrack | "AWS serverless, Lambda/DynamoDB" | Node.js, Python, React, Docker, Kubernetes, Terraform, GitHub Actions, Firebase |
| LiveOps Dashboard | "Real-time … live metrics streaming, automated alerting" | A "concept" that "explored" metrics and alerting |
| E-Commerce Analytics Platform | **Missing** | Lead project (47 resources, 5 Lambdas, 4 DynamoDB tables, Cognito/JWT, deploy in under 10 min) |
| Location | Toronto / Scarborough | Mississauga, ON |
| Hero stat | "AWS — Certified Path" | Already AWS certified (×3) |
| Skills | Missing Kubernetes (project experience), Ansible, Helm, CloudFormation, Jenkins, Prometheus/Grafana, Linux/networking, Azure, EKS/ECS/RDS/Route 53 | Listed |

### Functional and engineering

- **Content is hidden without JavaScript.** Every `.reveal` block starts at `opacity: 0`. Full-page screenshots, print, crawlers that don't scroll, and anyone using reduced motion see **empty sections**.
- **The contact form posts to `docs.google.com/forms/d/e/YOUR_FORM_ID/...`.** It is a placeholder, so every submission is lost.
- **7 dead `href="#"` links,** including every "View Project" link. Existing GitHub repos and YouTube demos (MediTrack) are not linked.
- **Profile photo:** a 3504×3476 JPEG (1.4 MB) displayed at 72×72. It accounts for most of the 1.4 MB page weight.
- **The particle canvas runs continuously** using O(n²) line drawing and ignores `prefers-reduced-motion`.
- **The typing effect** rotates through "Robotic Engineer" and "AWS Architect", which dilutes the target-role signal.
- **README** describes the old Bootstrap template (Isotope, Swiper, data.json), not the current site.

### Design and UX

- Dark only; there is no light mode.
- **Contrast failures:**
  - `--text-dim #3a5570` on `#020913` (≈2.6:1) is used for labels, the "STACK:" label and the diagram title.
  - `--text-secondary #6b8aaa` (≈5.5:1) is acceptable but borderline at 0.63–0.72 rem sizes.
- Tiny type is used throughout (0.62–0.72 rem mono labels).
- Neon cyan plus glow plus conic-gradient avatar ring plus particle network reads as a generic "cyber" template.
- The "architecture diagram" is text boxes with `──▶` arrows, not a real diagram.
- **Mobile:** the sidebar becomes an off-canvas drawer with no overlay, no focus trap and no Escape-to-close. The toggle has no `aria-expanded`.

### Accessibility

- Form inputs have `<label>` elements without `for`/`id`, so 4 controls are unlabeled.
- No skip link; nav icons are not `aria-hidden`.
- Only form inputs have a `:focus` style. Links and buttons rely on browser defaults against a dark background.

### SEO

- No canonical, Open Graph or Twitter card tags, favicon, `robots.txt`, `sitemap.xml` or JSON-LD `Person` schema.
- Title "Hamza Siddiqui · Cloud Developer" and the meta description ("Robotic Engineer") don't target the roles being sought.

## 3. Stack recommendation

**Recommendation: migrate to Astro + TypeScript + Tailwind CSS v4, deployed to GitHub Pages by a GitHub Actions workflow.**

| Option | Verdict |
|---|---|
| Keep a single static HTML file | Simple, but 2,000+ lines with inline everything and no components, data typing or build step for image optimization. Hard to maintain. |
| React SPA (Vite + React + TS + Tailwind) | Meets the brief, but ships a JS runtime to render static text. Content renders client-side, which is worse for SEO and first paint unless pre-rendering is added. |
| **Astro + TS + Tailwind** | Pre-renders to plain HTML with **zero JS by default**. Gives typed content collections (projects, experience, certifications), built-in image optimization, components and an easy GitHub Pages deploy. React components can be added as islands later if needed. |

UI components are hand-built: a small set of accessible Astro components (no heavy UI library needed). Technology icons come from Simple Icons and Lucide as inline SVG via `astro-icon`, which is tree-shaken. Architecture diagrams are hand-authored SVG components so they stay sharp, themeable for dark and light, and accessible (`<title>`/`<desc>`).

## 4. Information architecture

1. **Hero:** name, target roles (Cloud / DevOps / SRE), location "Mississauga, ON · Open to roles across Canada", 3 AWS certification badges, and "Download resume", "View projects" and GitHub/LinkedIn links.
2. **About:** a short, factual summary taken from the resume.
3. **Skills by domain:** 9 groups taken from the resume, with icons. No percentage bars.
4. **Experience timeline:** Opentech → Ecomtent → Chemical 101 → Dematic, with resume bullets, plus the Bright Network internship if it is kept (see open questions).
5. **Featured projects:** E-Commerce Analytics Platform, MediTrack and LiveOps Dashboard as case studies. Each covers Problem → Architecture (SVG diagram) → Implementation → Tech → Automation → Security → Outcomes.
6. **Architecture diagrams:** embedded per project, with an optional enlarged view.
7. **Certifications:** the 3 AWS certifications with verification links. Other courses (CCNA, AWS Academy, GraphQL, etc.) go in a smaller "Training & courses" list.
8. **Education:** Seneca 2025, Conestoga 2024, Essex BEng 2021.
9. **Links and contact:** email, phone, LinkedIn, GitHub and resume download. The broken form is replaced with a `mailto:` call to action, or a working Formspree form if you want one.

Testimonials exist in `data.json` but aren't on the live site. See the open questions.

## 5. Design direction (to be refined with the design skills in Phase 2)

- A restrained, editorial and technical look.
- A neutral slate/ink palette with **one** accent. No neon glow and no particle canvas.
- Dark and light themes via CSS variables. The theme follows the system setting, can be toggled, and is persisted without a flash on load.
- Type pairing: a characterful but legible grotesk for headings, a highly readable sans for body text, and mono only for small technical labels at 12 px or larger.
- Motion: small fade/translate on entry, but **content is visible by default** and motion is disabled under `prefers-reduced-motion`.
- WCAG 2.2 AA contrast in both themes, visible focus rings, a skip link and an accessible mobile menu.

## 6. Engineering plan

```
src/
  content/            # typed data: experience, projects, certifications, education, skills
  components/         # Header, ThemeToggle, Section, Timeline, ProjectCaseStudy, ArchDiagram/*, CertCard, SkillGroup, Footer
  layouts/Base.astro  # SEO head, theme bootstrap script
  pages/index.astro
public/               # resume PDF, favicon, robots.txt, og-image
.github/workflows/deploy.yml   # build → GitHub Pages (only enabled after approval)
```

- Delete the unused template, vendor files and the `data.json` system once all content has been migrated. This also removes school-era images from the deployed build (they stay in git history).
- Optimize the profile photo to WebP/AVIF at about 400 px.
- SEO: role-targeted title and description, canonical, Open Graph and Twitter tags, a generated OG image, JSON-LD `Person`, sitemap and robots.
- Base path `/website/` so it works on `hamzasid020.github.io/website/`.

**Deploy note:** GitHub Pages currently serves `main` from the repo root. Switching to an Actions-built deploy changes the Pages "Source" setting. That will be prepared but **not enabled without your approval**.

## 7. Testing plan (Phase 5)

Playwright (Python; no Playwright MCP is connected in this session):

- Screenshots at 1440, 820 and 390 px in both themes.
- Navigation and anchor checks, theme toggle persistence, and mobile menu keyboard checks (open, focus, Escape).
- A link checker over all internal and external links, and a console-error capture.
- An axe-core accessibility scan and a Lighthouse run.
- `npm run build`, then `astro preview` under the `/website/` base path.

## 8. Open questions (need your input before Phase 3 content)

1. **Fabricated-looking metrics:** the live site has percentages and counts that aren't in the resume. Drop them all, or are some real and verifiable?
2. **AWS certification verification links:** your Credly badge URLs for SAA-C03, Cloud Practitioner and Agentic AI Foundations.
3. **Project sources:**
   - The GitHub repo for the E-Commerce Analytics Platform.
   - Whether `Maverics-Seneca/Capstone-Project` is the MediTrack repo.
   - Whether LiveOps has a repo or screenshots beyond `assets/img/project/liveops/`.
4. **Keep or drop:**
   - Testimonials (11 in `data.json`).
   - Bright Network internship (2021).
   - Instagram/Facebook links.
   - Non-technical courses (Smart Serve, scuba, Use of Force, etc.). I recommend dropping these for the target roles.
5. **Contact:** use a `mailto:` link only, or set up a free Formspree form (requires your account)?
