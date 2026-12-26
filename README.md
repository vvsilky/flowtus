# Flowtus website review

Dutch and English static pages, a read-only routing Worker and sandboxed fictional demos. **Release on hold.** Do not deploy the repository, point Pages at this source tree or remove the notice. This branch has no deploy workflow. Before merging, separately review the existing GitHub Pages configuration and preserve the demo URL.

## Local review

Use Node 22.22.3 and npm. No credentials or other project checkout required.

```sh
npm ci
npm run dev
```

Open [Dutch](http://127.0.0.1:9864/nl/) or [English](http://127.0.0.1:9864/en/). The server binds to loopback. Restart after edits. Use only fictional data. Cal.com opens on request and is a real external service. Do not book a time during review.

```sh
npm run build
npm run preview
# In another terminal, with the preview stopped if rebuilding
npm test
npx playwright install chromium
npm run check
```

The check command rebuilds and runs the static and browser suites. Set CHROME=1 to use installed Google Chrome instead of downloaded Chromium. Browser checks use port 19864, emulate touch, stub the calendar and reject other external requests. Set CAPTURES to an absolute directory outside the checkout for full-page review images. Home budgets in KiB are 100 JS, 100 CSS, 700 images, 100 fonts and 1024 total, with local gzip estimates for text. These are lab checks. Check physical phones, live calendar behaviour and delivery separately with approval.

## Edit and verify

- The 24 December Flowtus Studio Engineering SEO build is the design baseline for both languages. Edit bilingual page templates in src/pages, common navigation, cards and examples in src/components, pricing in src/catalogue.json and calculator behaviour in src/growth.js. Review both translations and update independent test expectations when changing rates. Examples assume a €40 contribution per extra order.
- src/assets holds the Studio stylesheets, glass artwork and fictional demos. The public CRM demonstration is self-contained. src/studio/compile.mjs builds the shared controls and page scripts with esbuild. The home and portfolio galleries load the selected sample on demand. src/offers.css, src/home.css and src/review.css style the new commercial sections. No private CRM system, backend or write API is required.
- Optional local review copy goes in the ignored .local/review.json. Fields are name (plain text), experience (nl and en text) and pilot (positive integer fee and limit). Omit pilot to turn it off. A clean checkout uses a generic founder introduction and the three regular packages. Never commit review settings or generated files.
- build.mjs reads the route inventory and generates dist/public separately. Only the Worker should resolve these routes. Serving a raw directory loses redirects, response headers, indexing protection and the sandbox font policy. dist/NOTICE-REVIEW.txt blocks the notice release check. Preview responses carry noindex. Production routing tests simulate the canonical domain in memory.
- The previous noindex GitHub Pages showcase is preserved byte for byte in demo/index.html with its hash routes, sample estimates and browser-only controls. It stays outside the Worker inventory. The root only forwards legacy demo links. Neither HTML wrapper is a release entry point.
- Checks cover the 52 main pages, 8 sample variants, 48 sitemap entries, 532 aliases, links, forms, metadata, evidence, pricing, browser flows and release exclusions. No publication or search submission is part of these commands.

For rollback during review, switch back to the unchanged default branch. The current public hosting and calendar are independent of this local build.
