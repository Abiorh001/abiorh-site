# abiorh.com

The personal site and one-page resume of **Abiola Adeshina** ([abiorh.com](https://abiorh.com)).

## How it's made

- Next.js 16 (App Router), every page prerendered. TypeScript and one plain CSS file.
- Type: Special Gothic Condensed One for headlines, Special Gothic for text, Fragment Mono for code only.
- Colour: taken from the portrait. Studio grey `#454545`, shirt pink `#f2cfe8`, jacket black `#161416`. Red `#b00020` only means a crash or a wrong result.
- `src/data/profile.ts` holds the facts on the homepage. `src/app/resume/page.tsx` holds the resume, and `public/Abiola-Adeshina-Resume.pdf` is that page printed on one Letter sheet. Change both together.
- The crash test (`src/components/CrashTest.tsx`) is a drawing of the rules in OmniCoreAgent's docs. If those rules change, change it too.

## Development

```bash
bun install
bun run dev
bun run lint
bun run build
```
