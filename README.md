# personal website

<p align="center">
  <img src='https://github.com/Sekky61/personal_website/assets/24541288/57a360e6-c218-462b-b85d-4e3a5dc6f2f0' width='700'>
</p>

This project is my personal website - a portfolio website and a blog website.
Technologies used:
- [TanStack Start](https://tanstack.com/start)
- [TailwindCSS](https://tailwindcss.com/)

## Authoring articles

- The table of contents is generated for the highest level headers.
Keep this in mind when writing articles - do not use `#`.
- Use `[section link](#section-link)` to link to sections within the same article.
- Set `titleImage` in article frontmatter to a `.webp` image under `public/`; the metadata generation step creates a blurred 32×18 LQIP beside it. `bun run dev` and `bun run build` run this step automatically. ImageMagick with WebP support must be installed.

## License

This website is available under the MIT license. See the LICENSE file for more info.

## Development

To run the development server:

```bash
bun run dev
```

## Social sharing image

The default Open Graph and X card uses the internal `/og-card` route, prerendered with `noindex, nofollow`. Preview an article with `/og-card?article=SLUG`. Both variants use the site’s fonts, colors and artwork at 1200×630.

`bun run render:og` generates `public/og-default.png` and `public/open-graph/{slug}.png` from article metadata. `bun run build` refreshes metadata and generates these assets before bundling, including every published article and available draft. Article social metadata uses the generated landscape image rather than the original cover.

Commit the PNGs and `scripts/open-graph-manifest.json` to retain the cache across clean builds. The manifest hashes each article’s title, summary, titleImage path and artwork bytes, plus the shared template, styles, logo and renderer. Unchanged inputs and output bytes skip rendering and preserve file modification times; missing or changed PNGs regenerate. There are no runtime image generation requests. Vercel installs ImageMagick and Playwright's headless Chromium shell in its build environment.

The canonical origin defaults to `https://dev.majer.cz`. Set `PUBLIC_SITE_URL` in `.env.local` or your hosting build environment to override it. The override must be an HTTP(S) origin with no credentials, path, query or fragment; invalid values stop the build.

## Code checks and formatting

Generated files and build output are excluded from Biome checks.

- `bun run check` checks formatting, imports, and lint rules.
- `bun run check:fix` applies safe fixes and formatting.
- `bun run format` formats files in place.
- `bun run typecheck` checks TypeScript.
- `bun run test:e2e` runs the browser scenarios against a production build.

E2E scenario names describe a visitor's journey and its expected outcome.
Use `test.step` for meaningful stages of longer journeys, keeping actions and
their assertions together so failures read clearly in Playwright reports.
