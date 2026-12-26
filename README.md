# Baoyang Liu

[Academic homepage](https://n-0-v-1-c-e.github.io/) built with Astro and TypeScript.

## Development

Use Node.js 24 and run `npm ci`, then `npm run dev`. Run `npm run check` to check the source and `npm run build` to generate static files in `dist/`.

## Updates

- Edit the biography and contact links in `src/data/profile.ts`.
- Add publication metadata in `src/data/papers.bib`. Match its citation key in `src/data/extras.ts` to add a figure, summary and links.
- Keep only public assets in `public/`. Figures are static files and must be updated separately.

Push to `main` to deploy through GitHub Actions. The workflow sets `SITE_RELEASE=1` and `SITE_URL` for the public build.
