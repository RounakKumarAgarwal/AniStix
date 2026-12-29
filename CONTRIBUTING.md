# Contributing to AniStix

Thank you for your interest in contributing to AniStix! This guide explains how to set up the project locally, add new stickers, and submit a pull request.

## Getting Started

Make sure you have Node.js (v20 or newer) and `pnpm` installed.

1. Fork this repository and clone your fork:

   ```bash
   git clone https://github.com/<your-username>/AniStix.git
   cd AniStix
   ```

2. Install dependencies using `pnpm`:

   ```bash
   pnpm install --frozen-lockfile
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

Open `http://localhost:3000` in your browser to see the site.

## Project Layout

- `src/` — The Next.js website, showcase sections, and sticker workbench
- `packages/anistix/` — The publishable `anistix` React sticker package
- `packages/anistix/src/index.ts` — Public exports for all sticker components
- `packages/anistix/src/assets/` — Raw sticker artwork files

## Adding a New Sticker

1. Inspect existing sticker components in `packages/anistix/src/` to match the file structure and prop conventions (`StickerProps` with `size`, `width`, `height`, and `className`).
2. Keep backgrounds transparent and artwork crisp. If you use SVG IDs (such as gradients or clip paths), use React's `useId()` so multiple instances on the same page never collide.
3. Export your new PascalCase component from `packages/anistix/src/index.ts`.
4. Add the sticker to the `STICKERS` catalog in `src/components/StickerWorkbench.tsx` under the right pack.
5. Update `README.md` and `packages/anistix/README.md` if you add a new public sticker export.
6. Build the package to verify everything compiles cleanly:

   ```bash
   pnpm --filter anistix build
   ```

## Before Opening a Pull Request

Please run these checks from the repository root and make sure they pass:

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm --filter anistix build
pnpm build
```

Guidelines:

- Keep pull requests focused on one change or feature.
- Do not introduce `npm` or `yarn` lockfiles; this project uses `pnpm`.
- Do not manually edit generated files inside `packages/anistix/dist/`.
- Respect the existing design system and theme support (both light and dark modes).

## Questions or Ideas

If you want to suggest a sticker or report a bug, please open an issue on [GitHub Issues](https://github.com/holyarsenic/AniStix/issues).
