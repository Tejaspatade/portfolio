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
  - `site.ts`: identity, hero intro, hero stats, About's tech list and personal line, social links, `navLinks`
  - `work.ts`: roles. Each `id` is the `/experience/:id` route param. Each role's `projects` are its client engagements: they become the Experience tabs (`tab`, `client`, optional `period`).
  - `projects.ts`: the bento cards
  - `education.ts`

  To change copy, edit these files and leave components alone. Types are in `src/types/` and re-exported from `src/types/index.ts`.
- **Routes** (`src/App.tsx`):
  - `/` renders `Home`, the sections in this order: Hero, About, Experience, Projects, Contact. The structure follows gazijarin.com: intro, about with tech list, photo and personal line, engagements as tabs, projects, contact. Navbar socials and a side rail (`SideRail.tsx`, 1440px and up) complete it.
  - `/experience/:id` renders `src/pages/ExperienceDetail.tsx`.

  - Any other path renders `src/pages/NotFound.tsx`, a "GAME OVER" page with a playable Snake game (`components/Snake.tsx`). Unknown `/experience/:id` values render it too.

  The app uses `BrowserRouter`, and both routed pages are code-split with `React.lazy`.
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
- **Résumé:** `public/resume.pdf` is generated from `resume/resume.html`, a single-column, ATS-friendly A4 page with real text and written-out links. After editing the HTML, regenerate the PDF with headless Edge (the command is in the file's header comment), confirm it is still one page, and keep its facts in step with `src/data/`.
- **Links:** `isRealLink()` filters out `'#'` and `''`, so a placeholder URL never renders a dead button.
- **Theme:** an inline script in `index.html` sets the `dark` class before first paint. `ThemeProvider` reads that class back instead of recomputing it, and stores the choice in `localStorage['theme']`. If you change one side, change the other. The context object and `useTheme` live in `context/theme.ts`, separate from the provider, because React Fast Refresh needs it that way.
- **Contact** (`components/Contact.tsx`): EmailJS reads `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`, set locally in `.env.local` (see `.env.example`) and in production in the Cloudflare Pages project settings. If any of them is unset, the form falls back to `mailto:`. It also has a honeypot field and client-side validation.

## Conventions

- **Visual identity:** light mode is "Sticker Sheet" (sky background, ink outlines, hard offset shadows, tomato/sunflower/mint). Dark mode is "Bubblegum Terminal" (plum background, bubblegum/lemon/aqua).
- **Colours are semantic tokens.** Each one is a CSS variable in `src/index.css` (`:root` for light, `.dark` for dark), mapped in `tailwind.config.js`:
  - Surfaces: `bg`, `band` (alternating sections), `surface`, `raised`.
  - Text: `ink`, `muted`, `faint`.
  - Borders: `line` (outlines), `hair` (subtle dividers).
  - Accents: `accent` / `accent-ink` / `accent-on`, `pop` / `pop-on`, `fresh` / `fresh-on`. Use `accent-ink` for accent-coloured text and `*-on` for text placed on a fill.

  Never use raw palette colours (`zinc-*`, hex values) or `dark:` colour variants in components. Add or change a token instead. Exceptions: the white-on-scrim text over project media, and the `tone-*` placeholder gradients in `index.css`.
- **Sticker primitives:** `border-sticker` (2px ink in light, 1.5px plum in dark) and `shadow-sticker-sm` / `shadow-sticker` / `shadow-sticker-lg` (hard offset). Component classes in `index.css` include `card`, `card-hover`, `panel`, `btn-primary`, `btn-outline`, `btn-pop`, `icon-btn`, `sticker`, `index-chip`, `tag`, `tag-accent` and `mono-label`.
- **Code-style UI in both themes.** Nav links are `~/path`, section labels are `~/label` (from `Section.tsx`), and buttons read as commands (`./see-work`, `cd ~`, `./send-message`). Every code-style label carries a plain-English `aria-label` or `sr-only` text for screen readers.
- **Per-theme personality is CSS-only:**
  - `.hero-greet`: the rotating "hi," / "namaste," line of the hero heading. Handwritten in light, `> prompt` in dark.
  - `.name-mark`: scribbled underline in light, gradient text in dark.

  Keep a single markup structure and let `.dark` restyle it.
- **Game layer:**
  - The Experience section ends with `CareerMap.tsx`, which shows education and roles as levels (cleared / now playing) plus a locked "next level" that links to Contact. It is built from `education.ts` and `work.ts`, so it updates itself.
  - `EasterEggs.tsx` listens for the Konami code (↑↑↓↓←→←→BA) or five quick taps on the navbar logo (`RETRO_TAP_EVENT` in `lib/retro.ts`), and toggles a `retro` class on `<html>`. The 8-bit styles are at the end of `index.css`. The mode is deliberately not persisted.
- **Fonts:** `font-display` (Bricolage Grotesque) for headings, `font-sans` (DM Sans) for prose, `font-mono` (JetBrains Mono) for every code-style surface, `font-hand` (Caveat) for scribbles, and Press Start 2P only in 8-bit mode. They load from Google Fonts in `index.html`.
- **Width:** `max-w-page`.
- **Motion:** use Framer Motion with `useReducedMotion()`, and set `initial` to `false` when the user prefers reduced motion. The easing used throughout is `[0.22, 1, 0.36, 1]` (Tailwind: `ease-smooth`).
- **Layout:** sections are left-aligned on purpose. Avoid centred badge/title/subtitle stacks.
- **Project grid:** the bento layout in `data/projects.ts` is tuned to tile seven cards on a 4-column grid. If you add, remove or reorder projects, recheck the `size` values (the diagram is in that file).
- **Never name clients.** Client companies, products and internal tool names must not appear anywhere: not in copy, not in ids or file paths, and not in commit messages. Describe them by sector, scale and region instead, for example "Major Indian private bank" or "Global HR & payroll provider". The employer, Byteridge, may be named.
- **Hero stats** in `site.ts` must agree with the data in `work.ts`, for example the "04 enterprise clients" count. Update them together.
- **Code style:** no semicolons, single quotes, two-space indentation. Comments explain *why*, not *what*.
- **TypeScript:** `verbatimModuleSyntax` is on, so use `import type` for type-only imports. Unused locals and parameters fail the build.

## Known gaps

- Optional assets still missing: project media and logos. (`public/og.png`, `public/favicon.svg`, `public/profile.jpg` and `public/resume.pdf` exist.)
- The achievement bullets in `work.ts` describe responsibilities rather than measurable outcomes. The file has a NOTE about this.
- The main JS chunk is about 440 kB (140 kB gzipped). Most of that is React and Framer Motion, which every page uses.
