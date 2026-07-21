# Jonas Malm — Product Design Portfolio

World-class product design portfolio rebuilt in React. Positions Jonas as a designer of decision-dense energy systems — with deep case narratives, accessibility evidence, and craft-first visuals.

## Stack

- React 18 + Vite
- Tailwind CSS v4 (design tokens in `src/index.css`)
- react-router-dom
- Build-time prerender (static HTML per route for SEO / crawlers)

## Scripts

```bash
npm install
npm run dev
npm run build   # vite build + prerender all routes
```

## Routes

| Route | Page |
|-------|------|
| `/` | Home — positioning, featured work, approach |
| `/work` | Work index |
| `/work/:slug` | Case study |
| `/about` | About |
| `/resume` | Resume |
| `/contact` | Contact |

## Content

- Case studies: `src/data/cases.js`
- Resume: `src/data/resume.js`
- Site copy / nav: `src/data/site.js`
- Prerender routes: `src/data/routes.js`
- Images: `src/public/cases/...` and `src/public/about/`

Audit & roadmap: `docs/PORTFOLIO_AUDIT.md`

## Notes

- Metrics that cannot be verified use `[Add measurable outcome here]` placeholders — never fabricated.
- Confirm `site.email` in `src/data/site.js` before production deploy.
- St1 case is intentionally a confidential teaser until production clearance.
- Prerender keeps visuals identical; it only embeds page HTML at build time so bots can read the content.
