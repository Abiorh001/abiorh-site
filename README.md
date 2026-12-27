# abiorh.com

The personal site and one-page resume of **Abiola Adeshina** ([abiorh.com](https://abiorh.com)).

## How it's made

- Next.js 16 (App Router), every page prerendered. TypeScript and one plain CSS file.
- Type: Special Gothic Condensed One for headlines, Special Gothic for text, Fragment Mono for code only.
- Colour: off-white paper `#f2f1ee`, black `#181818` (the jacket in the portrait), grey `#444444` (the wall behind it), and one red, `#c92a12`, or `#ff5f3d` on black. Red only means a crash or a wrong result.
- Space: one idea at a time with a lot of room around it. Names stand on the left and everything about them starts from the same line further in.
- `src/data/profile.ts` holds the facts on the homepage. `src/app/resume/page.tsx` holds the resume, and `public/Abiola-Adeshina-Resume.pdf` is that page printed on one Letter sheet. Change both together.
- The crash test (`src/components/CrashTest.tsx`) is a drawing of the rules in OmniCoreAgent's docs. If those rules change, change it too.

## Development

```bash
bun install
bun run dev
bun run lint
bun run build
```
