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

The default Open Graph and X card uses the internal `/og-card` route, prerendered with `noindex, nofollow`. Its component and stylesheet reuse the site’s portrait, fonts and theme tokens. Run `bun run render:og` to start a temporary Vite server and regenerate `public/og-default.png` at 1200×630 from that route. Article pages use their own cover images.

Set `PUBLIC_SITE_URL` to the canonical HTTP(S) origin before building, for example in `.env.local` or your hosting build environment. The value must have no credentials, path, query or fragment. Invalid values stop the build; if omitted, canonical links and absolute Open Graph/X image and page URLs are omitted. No deployment hostname is assumed.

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
