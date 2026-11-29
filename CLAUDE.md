# CLAUDE.md

Personal portfolio site for Tejas Patade: a single-page app built with Vite, React 19, TypeScript and Tailwind CSS 3, plus one routed detail page. There is no backend. The contact form sends mail from the browser through EmailJS.

## Commands

```bash
npm install
npm run dev       # Vite dev server
npm run build     # tsc -b && vite build (type errors fail the build)
npm run lint      # eslint .
npm run preview   # serve dist/
```

There is no test suite. Before you consider a change done, run `npm run build` and `npm run lint`. Both pass cleanly today.

## Architecture

- **Content lives in data, not components.** Everything the site says is in `src/data/`:
  - `site.ts`: identity, hero intro, hero stats, social links, `navLinks`
  - `work.ts`: roles. Each `id` is the `/experience/:id` route param.
  - `projects.ts`: the bento cards
  - `skills.ts`, `education.ts`

  To change copy, edit these files and leave components alone. Types are in `src/types/` and re-exported from `src/types/index.ts`.
- **Routes** (`src/App.tsx`):
  - `/` renders `Home`, the sections in this order: Hero, Experience, Projects, Skills, About, Contact.
  - `/experience/:id` renders `src/pages/ExperienceDetail.tsx`.

  The app uses `BrowserRouter`, and `/experience/:id` is code-split with `React.lazy`.
- **Domain:** `https://tejaspatade.in`. The canonical, `og:url`, `og:image` and `twitter:image` tags in `index.html` hardcode it, because link-preview scrapers need absolute URLs.
- **Deployment:** the site is hosted on Cloudflare Pages, which builds with `npm run build` and publishes `dist`.
  - Deep links work with no config: Pages serves `index.html` for unknown paths whenever the build output has no `404.html`. Don't add a `404.html`, because that would break `/experience/:id`. `lib/assets.ts` already reads that `text/html` response as a missing file.
  - Cache headers live in `public/_headers`.
  - The Node version is pinned in `.node-version`, which both Cloudflare and CI read.
  - `tejaspatade.in` is the main address and `www` redirects to it. That redirect is configured in the Cloudflare dashboard, not in the repo.
  - `.github/workflows/ci.yml` runs lint and build on every push to `master` and on every pull request.
- **Section order is coupled in three places.** The order in `App.tsx`, `navLinks` in `data/site.ts`, and the `SectionId` union in `types/section.ts` must stay in step. The navbar scroll-spy (`hooks/useActiveSection.ts`) depends on it.
- **Every section uses `components/Section.tsx`.** It provides the numbered mono label, the heading, an optional intro and the `muted` alternating band. New sections should use it too.
- **Optional assets are probed at runtime** (`src/lib/assets.ts`). `useAsset(url)` sends a HEAD request and shares the result with every component that asks. It treats a `text/html` response as missing, because the Vite dev server serves `index.html` for unknown paths. If a file is missing, the UI shows a designed placeholder, so adding a file to `public/` needs no code change:
  - `public/resume.pdf`: résumé buttons in the navbar and hero
  - `public/og.png` (1200×630): social preview
  - `public/profile.jpg`: About portrait
  - `public/projects/<id>.jpg` / `.mp4`: project poster, and a video that plays on hover (or when in view on touch devices)
  - `public/logos/<company-id>.svg`: company mark
- **Links:** `isRealLink()` filters out `'#'` and `''`, so a placeholder URL never renders a dead button.
- **Theme:** an inline script in `index.html` sets the `dark` class before first paint. `ThemeProvider` reads that class back instead of recomputing it, and stores the choice in `localStorage['theme']`. If you change one side, change the other. The context object and `useTheme` live in `context/theme.ts`, separate from the provider, because React Fast Refresh needs it that way.
- **Contact** (`components/Contact.tsx`): EmailJS reads `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`, set locally in `.env.local` (see `.env.example`) and in production in the Cloudflare Pages project settings. If any of them is unset, the form falls back to `mailto:`. It also has a honeypot field and client-side validation.

## Conventions

- **Design tokens** are in `tailwind.config.js`:
  - One accent colour, `primary` (amber/gold). Use 700 for text on light backgrounds, 300 or 400 for text on dark ones, and 500 for fills.
  - Fonts: `font-display` (Space Grotesk) for headings, `font-sans` (Inter) for prose, `font-mono` (JetBrains Mono) for all metadata such as dates, labels and tech tags.
  - Width: `max-w-page`.

  Shared utility classes such as `container-page`, `mono-label`, `btn-primary` and `btn-outline` are defined in `src/index.css`.
- **Motion:** use Framer Motion with `useReducedMotion()`, and set `initial` to `false` when the user prefers reduced motion. The easing used throughout is `[0.22, 1, 0.36, 1]` (Tailwind: `ease-smooth`).
- **Layout:** sections are left-aligned on purpose. Avoid centred badge/title/subtitle stacks.
- **Project grid:** the bento layout in `data/projects.ts` is tuned to tile seven cards on a 4-column grid. If you add, remove or reorder projects, recheck the `size` values (the diagram is in that file).
- **Never name clients.** Client companies, products and internal tool names must not appear anywhere: not in copy, not in ids or file paths, and not in commit messages. Describe them by sector, scale and region instead, for example "Major Indian private bank" or "Global HR & payroll provider". The employer, Byteridge, may be named.
- **Hero stats** in `site.ts` must agree with the data in `work.ts`, for example the "04 enterprise clients" count. Update them together.
- **Code style:** no semicolons, single quotes, two-space indentation. Comments explain *why*, not *what*.
- **TypeScript:** `verbatimModuleSyntax` is on, so use `import type` for type-only imports. Unused locals and parameters fail the build.

## Known gaps

- Optional assets still missing: résumé, portrait, project media and logos. (`public/og.png` and `public/favicon.svg` exist.)
- The achievement bullets in `work.ts` describe responsibilities rather than measurable outcomes. The file has a NOTE about this.
- The main JS chunk is about 440 kB (140 kB gzipped). Most of that is React and Framer Motion, which every page uses.
