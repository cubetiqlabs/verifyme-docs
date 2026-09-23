# verifyme-docs

The public Verifyme documentation — Next.js 16 + [Fumadocs](https://fumadocs.dev).

```bash
bun install
bun run dev          # http://localhost:3000
bun run build        # must pass before merging a docs change
```

Pages are MDX in `content/docs/`; order and sections live in each folder's
`meta.json`. Components available in MDX: `Cards`/`Card`, `Callout`,
`Steps`/`Step`, `Tabs`/`Tab`, and code blocks (```` ```npm ```` renders
npm/pnpm/yarn/bun tabs).

Writing rules: short pages, one task each, real copy-paste examples (SDK first,
plain HTTP second), secrets server-side in every example. When the API, widget
or `@cubis/verifyme` changes, update the matching page in the same change.
