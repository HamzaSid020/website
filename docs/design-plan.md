# Design Plan (Phase 2)

## Subject, audience, job

- **Subject:** an AWS-certified cloud and DevOps engineer early in his career, whose evidence is real infrastructure code: Terraform, pipelines and Kubernetes manifests.
- **Audience:** Canadian technical recruiters (30-second scan) and hiring managers and engineers (5-minute deep read of the projects).
- **Primary job:**
  1. Within one screen, show the roles, certifications and location.
  2. Then prove it with architecture-level case studies tied to public repos.

## Concept: "drawing set"

Infrastructure engineers communicate through architecture drawings. The site borrows the vernacular of a technical drawing set: drafting-film background, ink linework, one blueprint-ultramarine ink, labelled boundaries (Region, VPC, cluster) and precise diagram lines. The rest of the page stays quiet so the diagrams are the one memorable element.

## Color

| Token | Light | Dark | Use |
|---|---|---|---|
| `paper` | `#EEF0EC` | `#131925` | page background |
| `sheet` | `#F8F9F6` | `#1A2130` | raised surfaces: diagram panels, header |
| `ink` | `#18212B` | `#E4E7EC` | text, diagram lines |
| `graphite` | `#4F5A65` | `#A0A9B8` | secondary text (AA on paper and sheet) |
| `rule` | `#C7CCC5` | `#2D3648` | hairlines, borders |
| `signal` | `#2D43C4` | `#9AA9FF` | the single accent: links, focus, active diagram flow |
| `valid` | `#1C6B45` | `#6FD39E` | semantic only: "valid through" on certifications |

## Type

- **Archivo (variable, with a width axis)** is the only text family.
  - Display uses width 125 (expanded) at weights 600–700.
  - Body text is width 100 at weight 400, 17 px, line-height 1.6, with a measure of 68 characters or fewer.
- **JetBrains Mono** is used only for literal code tokens, such as `aws_lambda_function` or resource counts inside diagrams. It is never used for UI labels.
- **Scale** (1.25 ratio): 14 / 17 / 21 / 27 / 34 / 42 / 64–88 px (hero, clamp).
- Sentence case everywhere. No tracked-out caps eyebrows and no middle-dot meta strings.

## Layout

```
┌ header: Hamza Siddiqui ............ About Experience Projects Certifications Contact  [◐] [Resume] ┐
│                                                                                                     │
│  Cloud and DevOps engineer building                      (expanded display, left aligned)          │
│  automated AWS infrastructure.                                                                      │
│  short factual sentence (resume summary)                                                            │
│  [Download resume] [Email]  GitHub  LinkedIn                                                        │
│ ─────────────────────────────────────────────────────────────────────────────────────────────────  │
│  Based in            Certified                                Looking for                           │
│  Mississauga, ON     AWS Solutions Architect – Associate      Cloud, DevOps, SRE, Cloud Support…   │
│                      AWS Cloud Practitioner · Agentic AI                                            │
└─────────────────────────────────────────────────────────────────────────────────────────────────────┘
About:       photo (small, square) | 2 short paragraphs
Skills:      3-column grid of 9 domains; key tools get monochrome brand icons
Experience:  date column | role, company, bullets   (a real sequence, so a timeline is justified)
Projects:    per project: title + summary + repo/role meta
             full-width DIAGRAM panel (drafting grid only here)
             2-col: Problem / Architecture / Implementation / Automation / Security / Outcomes
Certs:       3 AWS rows with validity and a "Verify on Credly" link; training list below
Education:   3 rows
Contact:     large email link, phone, LinkedIn, GitHub, resume; footer with Instagram/Facebook
```

- Content is left-aligned and the max width is 1200 px. On mobile everything stacks, the nav becomes a disclosure menu, and the diagrams reflow to a vertical layout.

## Principles

1. **Evidence over adjectives.** Every claim maps to the resume or a repo file. No invented numbers.
2. **The diagrams are the hero of the content.** They are drawn as accurate SVG, show the trust boundaries and are keyboard-focusable. Each has a text equivalent.
3. **One motion moment.** A diagram's flow lines draw once when it scrolls into view, and nodes highlight their connections on hover or focus. Nothing else animates unprompted, and reduced-motion users see the final state.
4. **Visible by default.** No content depends on JavaScript to appear.
5. **Radius hierarchy:** buttons 6 px, panels 10 px, everything else square with hairline rules. There are no shadow cards.

## Review against generic defaults

- **Rejected:** the database suggested slate `#0F172A` with sky `#0369A1` in a Swiss minimal style. That is the default "professional SaaS" palette. It was replaced with drafting-film paper and ultramarine ink, which come from the drawing-set concept.
- **Rejected:** a dark-only neon cyan theme (the current site). It is a near-black + single bright accent default.
- **Rejected:** a name-as-giant-headline hero. Recruiters scan for the role, so the headline is the role statement and the name lives in the header and title.
- **Avoided:** mono UI labels, all-caps eyebrows, 01/02/03 numbering (except the experience timeline, which is a real sequence), → glyphs on buttons, and identical rounded cards.
