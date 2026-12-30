# jonramos.dev

Personal site and portfolio of Jon Ramos, software engineer in Urnieta, Basque Country. Built with [Astro](https://astro.build) 5, server-rendered, in three languages. Live at [jonramos.dev](https://jonramos.dev).

The hero contains a working Clojure REPL. Type `(help)` in it.

## Stack

- **Astro 5** with the Node adapter (SSR, standalone mode)
- **TypeScript** everywhere; no client framework on the page
- **Astro Actions + Resend** for the contact form, with React Email templates
- **Leaflet** for the location map, fetched only when it scrolls near the viewport
- **Self-hosted fonts**: Crimson Pro (serif) and JetBrains Mono, preloaded, with metric-matched local fallbacks
- **Docker + GitHub Actions** for CI and deploys
- **pino** for structured server logs

## The REPL

The terminal in the hero runs real Clojure. When you focus the input, the page loads [Scittle](https://babashka.org/scittle/) (SCI, the interpreter inside babashka) from `public/vendor/`, and everything you type is evaluated by it:

```clojure
user=> (def jon (software-engineer))
#'user/jon
user=> (skills)
[:clojure :clojurescript :datomic :re-frame :react :astro :typescript :postgresql]
user=> (theme :light)
:light
user=> (* 6 7)
42
```

Site commands are plain Clojure in `public/repl/site.cljs`, loaded through a `<script type="application/x-scittle">` tag that Scittle evaluates into the `user` namespace (the page side is `src/components/repl/sci.ts`): `(projects)`, `(experience)` and `(contact)` scroll to their sections, `(theme :light)` flips the theme and `(help)` lists them. `println` output is shown in the REPL. Arrow keys recall input history.

Scittle is about 200 KB gzipped, so it is never part of the first load: Lighthouse doesn't type, and doesn't pay for it. Until it arrives, or if it can't load, a small built-in evaluator (`def`, `if`, arithmetic, sequences, the same site commands) answers instead. To upgrade Scittle, replace `public/vendor/scittle-<version>.js` and its license file, then update the path in `sci.ts`.

## i18n

English, Spanish and Basque, routed by path (`/en`, `/es`, `/eu`). The root URL resolves the language from the `Accept-Language` header and rewrites. Every page emits hreflang alternates for the same path in the other two languages, and the sitemap repeats them.

## Performance and accessibility

- Layout shift engineered out: the hero reserves height for the REPL lines, images declare `aspect-ratio`, fonts ship fallback metrics, `100svh` keeps mobile address-bar collapse from re-centering the hero
- Leaflet (~150 kB) loads through a dynamic import behind an IntersectionObserver
- Animations (typewriter, reveal-on-scroll, aurora) run in CSS, gate on `prefers-reduced-motion`, and degrade to visible content without JavaScript
- WCAG AA contrast in both themes, keyboard-operable menus and filters, `aria-live` form status
- JSON-LD structured data (Person, ProfilePage, WebSite, BreadcrumbList), per-page canonical and Open Graph tags

## Commands

| Command        | Action                               |
| :------------- | :----------------------------------- |
| `pnpm install` | Install dependencies                 |
| `pnpm dev`     | Dev server at `localhost:4321`       |
| `pnpm build`   | Type-check (`astro check`) and build |
| `pnpm preview` | Preview the production build         |

Node 22+ (see `.nvmrc`).

## Docker

```sh
docker build -t jonramos:latest .
mkdir -p logs && chown 1000:1000 logs
docker compose up -d
```

The container runs as the unprivileged `node` user (`1000:1000`) with a read-only root filesystem and dropped capabilities. Ensure the host `./logs` directory is writable by UID/GID `1000:1000` before starting (including on production servers using an admin-managed compose file). Logs land in `./logs` (override with `LOG_DIR`): `info.log`, `warn.log`, `error.log`. Stop with `docker compose down`.

## Brand images

Favicons (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`), manifest icons and the Open Graph cards in `public/og/` (home and local-business page, one per language) are all generated:

```sh
node scripts/brand/render.mjs
```

It decompresses Archivo, makes static instances with fontTools (`python3` with `fontTools` required), converts "JR" to paths for the SVG icon, and renders with resvg-js. Re-run it after changing copy, colours or the photo.

## Design system

Whitewash ground, deep Kontxa-bay blue (`#163b57`) for the big walls and a sand accent (`#e9c46a`) for the one line and button that matter. Archivo, a variable font, does all the talking: squeezed to 62% width for headlines, like the numerals painted on frontón walls, and normal width for reading. JetBrains Mono only appears in the REPL. Tokens live in `src/styles/global.css`.
