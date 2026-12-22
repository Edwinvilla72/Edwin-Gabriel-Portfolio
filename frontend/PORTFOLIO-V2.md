# Portfolio v2 review

Run these commands from `frontend` with Node and npm installed.

```sh
npm ci
npm run dev
```

For verification, run `npm run typecheck`, then `npm run build` and `npm test`. The Playwright suite serves the existing production build on loopback port 4396. If Chromium is missing, install it once with `npx playwright install chromium`. There is no lint configuration in this project.

## Navigation and content

- `src/portfolio/Home.tsx` composes six chapters. The reusable dock in `Dock.tsx` takes a list of destinations and the currently visible section. Color tokens live in `portfolio.css`.
- `useJourney.ts` pins the viewport only when the layout fits, the viewport is at least 960 by 680 CSS pixels and motion is allowed. ScrollTrigger translates the row by its measured overflow. The hook compares visible areas to identify the active section. Links resolve to measured offsets and browser history retains the last chapter seen per entry during the session.
- `profile.ts` contains About and Journey content. Employment titles, UCF graduation date and GPA follow the repository résumé. The original photos remain in the repository. The new site uses smaller WebP copies in `assets/optimized`.
- `Library.tsx` reads the existing catalogue from `src/components/projectsData.ts`. Add an optional cover and color by slug. The default cover uses the project name. The selection border animates a CSS angle on a separate layer.
- `Project.tsx` adds engineering notes and results when available. The dock includes only sections with content. The original finance-tracker slug is retained for FamFin.
- `/projects?project=shade` redirects to `/projects/shade`. The full library is at `/#projects`. Original pages remain at `/classic`, `/classic/projects`, `/about`, `/contact`, `/blog` and `/internship-portfolio`. These pages retain the earlier visual theme.
- Deployment configuration is unchanged. The existing host needs its usual SPA fallback for direct navigation to project URLs.

## Material for review

- Education uses the UCF campus as a stand-in for a graduation photo. Outside work uses the childhood photo until a separate lifestyle image is available.
- The hero uses the existing professional headshot. The typographic covers are original design proposals. The knw. cover uses the existing logo.
- OASim has no project entry in the repository. Add a description, role, stack, links and approved visuals before including it. The first portfolio and iCloud utility have no matching screenshots. No architecture diagrams were identified.
- The project library keeps the date ranges in the existing catalogue. Confirm which projects are still active before publishing.
