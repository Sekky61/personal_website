# personal website

<p align="center">
  <img src='https://github.com/Sekky61/personal_website/assets/24541288/57a360e6-c218-462b-b85d-4e3a5dc6f2f0' width='700'>
</p>

This project is my personal website - a portfolio website and a blog website.
See the website deployed [here](https://personal-website-ten-omega-54.vercel.app/).

Technologies used:
- [TanStack Start](https://tanstack.com/start)
- [TailwindCSS](https://tailwindcss.com/)

## Authoring articles

- The table of contents is generated for the highest level headers.
Keep this in mind when writing articles - do not use `#`.
- Use `[section link](#section-link)` to link to sections within the same article.

## License

This website is available under the MIT license. See the LICENSE file for more info.

## Development

To run the development server:

```bash
bun run dev
```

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
