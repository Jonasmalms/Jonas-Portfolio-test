# Portfolio Audit & Rebuild Roadmap

**Subject:** jonasmalm.se + local React scaffold  
**Standard:** Would this impress a senior hiring manager at Apple, Google, Spotify, Airbnb, Stripe, Figma, Notion, Anthropic, or OpenAI?

**Verdict on current live site:** No. Capable raw material (energy domain, research rigor, shipped visualization work) is buried under junior presentation, weak storytelling, and incomplete evidence.

---

## Principles from world-class portfolios (not copies)

1. **Positioning in 5 seconds** — unique POV, not job title + city.
2. **Work dominates** — full-bleed artifacts; text frames decisions.
3. **Case studies argue** — problem → insight → decision → trade-off → outcome.
4. **Product ownership** — prioritization, hypotheses, metrics, constraints.
5. **Accessibility as craft** — shown in decisions, not as a badge.
6. **Restraint** — minimal nav, one job per section, motion that clarifies.
7. **Honest reflection** — mistakes and “what I’d redo” signal seniority.
8. **Engineering literacy** — systems, handover, constraints, collaboration.

---

## Critical (hiring probability: −40 to −60%)

| Finding | Why it’s a weakness | How top companies’ designers solve it | Action |
|---|---|---|---|
| Generic hero (“Product Designer based in Stockholm”) | Interchangeable with hundreds of candidates; no differentiated value | Open with a sharp POV tied to domain expertise | Rewrite hero: complex systems / energy / decision-dense flows |
| Case studies lack product & business narrative | Hiring managers cannot assess ownership or impact | Structure: context, goals, constraints, role, research, decisions, trade-offs, validation, results, reflection | Rebuild every case around that arc |
| Thin or missing case pages (Onboarding, Lidl, St1 “coming soon”) | Incomplete work reads as unfinished thinking | Ship fewer, deeper cases; teaser confidential work with process without leaks | Deepen Greenely ×3; Lidl as secondary; St1 as confidential teaser |
| Images too small / not hero-level | Craft cannot be evaluated | Full-width frames, annotated walkthroughs, zoomable detail | Large media system + lightbox |
| Typos, grammar, vague UX language | Signals low editorial bar | Precise, evidence-based writing | Full rewrite |
| Live site built on WordPress/Elementor with a11y overlays | Overlay remediations ≠ accessible product craft; performance & semantics suffer | Semantic HTML, intentional contrast, keyboard paths as design | Rebuild in React with a11y-first components |

## High (−20 to −35%)

| Finding | Why | World-class pattern | Action |
|---|---|---|---|
| No Resume page | Recruiters bounce | Dedicated resume aligned with brand | `/resume` |
| Navigation noise (`Services`, Swedish anchors, photos CTA mid-funnel) | Dilutes conversion path | Home / Work / About / Resume / Contact | Minimal IA |
| Research listed as methods, not decisions changed | Methods ≠ insight | “What we learned → what we changed → what surprised us” | Research sections rewritten |
| Accessibility claimed, not demonstrated | Claims without artifacts fail scrutiny | WCAG decisions, before/after, keyboard/SR notes | Dedicated a11y sections in cases |
| No design-system thinking shown | Systems designers are hired for leverage | Tokens, components, naming, scale | Systems section + case evidence |
| Placeholder contact email in local scaffold | Broken conversion | Real CTA + mailto | Fix contact |
| Skills-as-tool-lists | Junior signal | Skills as outcomes and craft | Replace with approach + proof |

## Medium (−10 to −20%)

| Finding | Why | Action |
|---|---|---|
| Duplicate outcome copy on History Graph | Carelessness | Edit |
| Inter + cream palette (local scaffold) | Generic / overused AI aesthetic | New visual system: cool stone + energy teal, Syne + Source Sans 3 |
| No motion / page rhythm | Feels static vs product craft | Reveal, hover, progress, reduced-motion respect |
| School project weighted equally | Dilutes signal | Demote Lidl; lead with Greenely |
| Photos section competing with work | Distracts hiring path | Move to About as secondary |
| Missing SEO meta / Open Graph on SPA | Shareability & discovery | Per-route meta |

## Low (−5%)

| Finding | Action |
|---|---|
| Footer year / copyright only | Enrich with location + links |
| 404 page thin | Brand-consistent 404 |
| Placeholder SVG cases in repo | Remove fake ecommerce/brand cases |

---

## Rebuild scope

### Information architecture
- `/` Home — positioning, featured work, approach
- `/work` Work index
- `/work/:slug` Case studies
- `/about` About
- `/resume` Resume
- `/contact` Contact

### Case study template (every project)
Context → Problem → Business goals → User goals → Constraints → Role → Team → Research → Insights → Principles → Opportunities → Strategy → Hypotheses → Exploration → Iterations → Decisions → Trade-offs → Accessibility → Collaboration → Engineering → Validation → Results → Business/user impact → Reflection → What I’d improve

Where metrics are confidential or unknown: `[Add measurable outcome here]` — never invent.

### Visual system
- Atmosphere: layered cool stone gradients + subtle grid (not flat cream)
- Accent: energy teal (domain-aligned, not purple)
- Type: Syne (display) + Source Sans 3 (UI/body)
- Work-first imagery, no hero cards, no floating badges

### Quality gates
Product thinking · Research · Business · Systems · Accessibility · Visual craft · Interaction · Strategy · Executive writing · Engineering collab · Ownership

---

## Implementation order
1. Audit (this doc)
2. Design tokens + shell (nav, footer, motion, a11y primitives)
3. Content model + rewritten cases
4. Home / Work / Case / About / Resume / Contact
5. Critique pass → refine hierarchy, writing, motion
6. Build, Lighthouse-minded cleanup, PR
