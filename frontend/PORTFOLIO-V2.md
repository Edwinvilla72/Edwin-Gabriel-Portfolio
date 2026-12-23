# Portfolio v2 review

Use Node 22.18+ and npm. First run `npm ci` and `npm start` from `backend` in another terminal for the blog. See [Writing and hosting](../WRITING.md) for setup, backups and deployment. From `frontend` run

```sh
npm ci
npm run dev
```

For verification, run `npm run typecheck`, then `npm run build` and `npm test`. The Playwright suite serves the existing production build on loopback port 4396. If Chromium is missing, install it once with `npx playwright install chromium`. There is no lint configuration in this project.

## Navigation and content

- `src/portfolio/Home.tsx` composes six chapters. The reusable dock in `Dock.tsx` takes a list of destinations and the currently visible section. Color tokens live in `portfolio.css`.
- `useJourney.ts` pins the viewport only when the layout fits, the viewport is at least 960 by 680 CSS pixels and motion is allowed. ScrollTrigger translates the row by its measured overflow. The hook compares visible areas to identify the active section. Links resolve to measured offsets and browser history retains the last chapter seen per entry during the session.
- `profile.ts` contains About and Journey content. Employment titles, UCF graduation date and GPA follow the repository résumé. The original photos remain in the repository. The new site uses smaller WebP copies in `assets/optimized`.
- `Library.tsx` reads the existing catalogue from `src/components/projectsData.ts`. Set `cover` to the square menu image independently of `gallery`. Each gallery entry includes the source dimensions and alternative text. The same cover appears on the shelf and project detail page. The selection border animates a CSS angle on a separate layer.
- `Project.tsx` adds engineering notes and results when available. The dock includes only sections with content. The original finance-tracker slug is retained for FamFinApp.
- `/projects?project=shade` redirects to `/projects/shade`. The full library is at `/#projects`. The archive at `/classic`, contact page, blog and internship portfolio now use V2. `/about` resolves to the About chapter and `/classic/projects` follows the project shortcuts.
- Deployment configuration is unchanged. The host will need an API proxy before the writing pages can go live.

## Material for review

- Education and Outside work use the UCF jump and Halloween photos. The Personal album includes Raven, the breadboard, the Knight statue and a cropped exam result. The call and contact information were excluded. The IBA logo and Savvy screenshot appear in Projects.
- The hero uses the existing professional headshot. Each folder under `assets/images/Projects` has a menu image. Seven `menu.svg` designs are custom. IBA, KNW, SHADE and Fitopia use supplied logos. Fitopia retains the `/projects/fitgame` URL.
- Personal uses the [React Bits Stack](https://reactbits.dev/components/stack) with the installed Framer Motion package. Its license is included in `public/react-bits-LICENSE.md`. Drop audio in `assets/snippets` to replace the music demos. See [snippet instructions](assets/snippets/README.md). Edit `favorites` in `src/portfolio/favorites.ts` to replace the sample Games, Movies, Songs or Foods for each category. Import the corresponding images from `assets/favorites`. A populated category automatically drops its sample label.
- The first portfolio and iCloud utility have no matching screenshots. No architecture diagrams were identified.
- The project library keeps the date ranges in the existing catalogue. Confirm which projects are still active before publishing.

## Motion and visual refinement

Desktop interpolation is scoped to the pinned homepage. Lenis is the only added runtime dependency. Its automatic frame loop is disabled. GSAP's ticker drives Lenis in milliseconds, and Lenis notifies ScrollTrigger on scroll. The track keeps linear easing and direct scrubbing. No global ticker configuration changes are needed on legacy pages. Resize, unpinning and unmounting remove the Lenis instance, ticker callback and listeners.

### Tuning

| File in src/portfolio | Controls |
| --- | --- |
| motion.ts | `lerp` at 0.085 controls settling. Lower values coast longer. `wheelMultiplier` at 1 preserves input distance. `navigationSeconds` at 0.92 sets the dock travel duration. |
| motion.ts | `headingAt`, `visualAt` and `copyAt` define visibility thresholds of 26%, 41% and 57%. `parallax` is the maximum offset in viewport width units. |
| useJourney.ts | Measures transformed panel rectangles, chooses the largest visible area, and applies one-time reveal classes. Keyboard focus immediately reveals its panel. |
| portfolio.css | Shared timing tokens for hover, underlines, selection, profile changes, headings, photographs and detail page entry. |
| motion.css | Masked lines, stagger offsets, image entrances, timeline drawing and keyboard overrides. |

The project shelf handles horizontal gestures locally. Vertical wheel input still moves the main journey. Project details use native vertical scrolling, the same Mii profile link and an entrance transition. Returning to the library restores the selection and shelf offset within the current session.

I evaluated React Bits AnimatedContent and text effects. No React Bits component was imported or copied. The existing visibility measurement handles horizontal chapter entrances and CSS masks handle the known headline line breaks. This keeps a single scroll coordinator and avoids additional per-element triggers.

For review, try a slow pass from Home to About, reverse mid-scroll, and interrupt a long dock jump. Check the profile selector, then browse the last few covers and return with browser Back. Use reduced motion to review the same content without pinning, parallax or moving selection borders.
