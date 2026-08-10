# Lattice — A Journal of Interdisciplinary Research

The Lattice journal website: Next.js (App Router) + TypeScript + Tailwind CSS,
statically exported and deployed to GitHub Pages.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

Articles, issues, and the editorial board are plain data files, not a CMS —
see [`CONTENT.md`](./CONTENT.md) for where to edit them.

## Building

```bash
npm run build
```

Static export is enabled (`output: 'export'` in `next.config.ts`), so this
produces an `out/` directory of static HTML/CSS/JS deployable to any static
host. Pushing to `main` also triggers `.github/workflows/deploy.yml`, which
builds and publishes to GitHub Pages automatically.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS v4 (brand tokens in `src/app/globals.css`)
- No backend — static data in `src/data/`, accessed via `src/lib/content.ts`
