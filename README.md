# Contour Works

Iqra Manaqibal Atqiya’s portfolio uses Next.js App Router and TypeScript. Home includes an interactive relief map and the optional Survey Run puzzle. About and Projects share navigation, search, contact actions and the illustrated footer.

## Local development

From the repository root, install the locked dependencies with `npm ci` on a fresh checkout. Run `npm run dev` and open [localhost:3000](http://localhost:3000). The production build needs access to Google Fonts for Instrument Serif and Plus Jakarta Sans.

## Where to make changes

| Area | Location |
| --- | --- |
| Page composition and metadata | [src/app](src/app) contains [Home](src/app/page.tsx), [About](src/app/about/page.tsx), [Projects](src/app/projects/page.tsx) and the [root layout](src/app/layout.tsx). |
| Portfolio content | [src/lib/data](src/lib/data) holds profile, experience, projects, social links, navigation and technology records. Project slugs also serve as public anchors. |
| Page sections | [home](src/components/home), [about](src/components/about) and [projects](src/components/projects). Both Home and Projects use the same project card. |
| Shared components | [navigation](src/components/navigation) includes search and dialog helpers. [footer](src/components/footer), [contact](src/components/contact) and [ui](src/components/ui) hold shared controls and sections. |
| Application providers | [src/context](src/context) composes command palette, toast and sound providers. |
| Interactive features | [terrain](src/features/terrain) owns the gated 3D renderer. [survey-run](src/features/survey-run) owns rules, tests, controls and flat mode. [sound](src/features/sound) owns audio and mute preferences. |
| Styling | [globals.css](src/app/globals.css) imports shared [tokens and illustrations](src/styles). CSS modules live alongside their components. |
| Public files | [public/images](public/images) contains project screenshots, the keyboard photo, illustrations, cursors and responsive terrain posters. URLs start at `/images/`. |

Use relative imports for neighboring components and the `@/` alias for other component folders. Keep the renderer behind its Home-only dynamic import.

## Verification

```powershell
npm.cmd run lint
node node_modules/typescript/bin/tsc --noEmit --incremental false
node --test src/features/survey-run/rules.test.mjs
npm.cmd run build
npm.cmd start
```

Open all three routes on desktop and mobile. Check the project anchors, search, contact links, sound switch, poster fallback and Survey Run. Before a Git-based deployment, review `git status --short -uall` for new files as well as deletions. A local build includes untracked files.

## Maintenance

Run `node scripts/convert-images.mjs` from the repository root to convert project PNGs in `public/images/projects` to WebP. The [converter](scripts/convert-images.mjs) can overwrite matching WebPs. Review the output before removing originals.
