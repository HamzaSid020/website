# Design Plan (v2, "midnight control plane")

Replaces the v1 "drawing set" plan. v1 was technically sound, but it read like an online resume and documentation: one long text column, a side heading column on every section, and few visual anchors.

## Subject, audience, job

- **Subject:** an AWS-certified cloud and DevOps engineer early in his career. His evidence is real infrastructure code: Terraform, pipelines and Kubernetes manifests.
- **Audience:** Canadian technical recruiters, who do a 30-second scan, and hiring managers and engineers, who spend 5 minutes on a case study.
- **Primary job:**
  1. In the first screen, show the person, the role, the location, availability and four verified numbers.
  2. Then prove them with project cards that lead to case studies.

## Concept

The concept is a midnight operations console. Navy surfaces hold one action colour and one status colour. The architecture-diagram vernacular (dashed boundaries with a small label) carries over from v1. It is used once outside the diagrams: around the hero portrait, where the boundary is labelled with the location.

## Color

| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` | `#F4F6FA` | `#0C1424` | page background |
| `sheet` | `#FFFFFF` | `#111C31` | panels and cards |
| `sheet-2` | `#EEF2F8` | `#15223B` | alternate section band, chips |
| `ink` | `#0F1B2E` | `#E4EAF4` | text, diagram lines |
| `graphite` | `#4A5872` | `#9BA8BF` | secondary text (AA on every surface) |
| `rule` / `rule-strong` | `#DDE3ED` / `#B4BFD1` | `#1F2C47` / `#33446B` | borders, dashed boundaries |
| `signal` (blue) | `#2352C8` | `#84A6FF` | actions and links only |
| `pulse` (cyan) | `#0A7487` | `#5FD0E2` | live status only: open-to-work, project status, the active path in a diagram |
| `valid` | `#1B6B45` | `#6FD39E` | certification validity |

Dark is the default theme. Light is a full theme with the same hierarchy, not an inverted afterthought.

## Type

- **Archivo (variable, with a width axis)** is the only text family.
  - Display uses width 125 at weight 650. It is used for the name, case-study titles and metric values.
  - Headings use width 115 at weight 620.
  - Body text is width 100, 17 px, line-height 1.6, with a measure of 66 characters or fewer.
- **JetBrains Mono** is used only inside diagrams, for literal service names and ports.
- Sentence case throughout, with no all-caps eyebrows.

## Layout

```
Hero:        [status dot] open to roles             ┌╌ Mississauga, Ontario ╌╌╌┐
             Hamza Siddiqui (display)               ╎  portrait 4:5             ╎
             Cloud & DevOps Engineer                ╎ [SAA badge tag]           ╎
             intro · location · [View projects] [Download resume] GH LI └╌╌╌╌╌╌╌╌╌╌╌╌╌┘
             ┌ 3+ years │ 3 AWS │ 47 │ < 10 min ┐   (verified metric strip)
Sections:    heading left, short intro right; content full width below; alternate bands
Projects:    3 cards: real visual → status → title → teaser → 3 metrics → tech chips → [Case study] [GitHub]
Experience:  vertical timeline; compact cards with logo, 2–3 highlights, tags, "Show more"
Toolkit:     6 domain cards; chips styled by evidence: filled = work, outlined = projects, dashed = working knowledge
Case pages:  /projects/<slug>/: header + metrics, real visual, interactive diagram, contribution split (team work), six sections
```

## Principles

1. **Evidence over adjectives.** Every number maps to the resume, a repository file or commit history, or a credential page.
2. **Honest states.** Concept work carries a dashed status marker and "Concept, not built". The lab shows an empty state rather than placeholder articles.
3. **One motion moment per page.** On the home page the hero copy settles and the boundary draws in. On case pages the diagram flow lines draw in. Everything else moves only in response to the user. Reduced motion shows the final state.
4. **Radius hierarchy:** panels 14 px, buttons 8 px, chips 6 px. There are no shadows in dark mode, and only a faint one in light mode.
5. **Visible by default.** No content depends on JavaScript.

## Review against generic defaults

- The brief asks for midnight navy with blue and cyan accents. Navy with cyan easily becomes the "neon developer" look, so cyan is restricted to status signals and never used for decoration or glow.
- **Rejected:** the design database's suggestion of a slate background, a green "run" accent and monospace UI labels. It is the default developer-tool look.
- **Rejected:** identical rounded cards with the same shadow on everything. Panels, chips and buttons have distinct radii, and dark mode uses borders, not shadows.
- **Kept from v1:** Archivo's wide cut, because it is distinctive and already loaded, and the diagram vernacular.
