# Hamza Siddiqui: Portfolio

Personal portfolio for cloud, DevOps and SRE roles. Live at <https://hamzasid020.github.io/website/>.

Built with [Astro](https://astro.build), TypeScript and Tailwind CSS v4. The output is static HTML with very little JavaScript, served from GitHub Pages under `/website/`.

## Develop

```bash
npm install
npm run dev       # http://localhost:4321/website/
npm run build     # type-check + static build to dist/
npm run preview   # serve dist/ locally
```

## Where things live

| Path | What |
|---|---|
| `src/data/portfolio.ts` | All page content: profile, hero metrics, highlights, experience, toolkit, projects, certifications, lab, education |
| `src/data/testimonials.ts` | Testimonials; `featured: true` puts one on the home page (keep it to three or four) |
| `src/data/diagrams.ts` | Architecture diagram specs (nodes, edges, groups, text walk-through) |
| `src/components/diagrams/Diagram.astro` | Renders a diagram spec as accessible, themeable SVG (`variant="preview"` for card thumbnails) |
| `src/pages/index.astro` | Home page |
| `src/pages/projects/[slug].astro` | One case-study page per project, at `/website/projects/<slug>/` |
| `src/components/` | Header, Hero, Section, ProjectCard, Experience, Toolkit, Certifications, Lab, Testimonials, Footer |
| `src/assets/` | Portrait, project visuals, official badge images, employer logos (optimized at build time) |
| `src/styles/global.css` | Design tokens (light/dark) and shared styles |
| `public/` | Resume PDF, favicon, social image, robots.txt |

### Adding to the Engineering lab

Add an entry to `lab` in `src/data/portfolio.ts` once an article or demo is published and finished. While the list is empty the section shows an empty state.

Every claim on the site should trace to the resume, a file or commit history in a linked repository, or a public credential page. Don't add metrics that aren't in those sources.

## Deploy

`.github/workflows/deploy.yml` builds and publishes `dist/` on push to `main`. Before it can deploy, set **Settings → Pages → Source** to **GitHub Actions**.
