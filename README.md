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
| `src/data/portfolio.ts` | All page content: profile, skills, experience, projects, certifications, education |
| `src/data/diagrams.ts` | Architecture diagram specs (nodes, edges, groups, text walk-through) |
| `src/components/diagrams/Diagram.astro` | Renders a diagram spec as accessible, themeable SVG |
| `src/components/` | Header, Hero, Section, ProjectCase |
| `src/styles/global.css` | Design tokens (light/dark) and shared styles |
| `public/` | Resume PDF, favicon, social image, robots.txt |

Every claim on the site should trace to the resume or to a file in a linked repository. Don't add metrics that aren't in those sources.

## Deploy

`.github/workflows/deploy.yml` builds and publishes `dist/` on push to `main`. Before it can deploy, set **Settings → Pages → Source** to **GitHub Actions**.
