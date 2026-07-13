# Take-Home — US State Income Tax Calculator

Estimate take-home pay across all 50 states + DC. Next.js 14 (App Router),
TypeScript (strict), zero UI dependencies — the donut and animated figures
are hand-rolled SVG/RAF.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm test         # calculation engine unit tests (vitest)
```

## Architecture

- `lib/tax/types.ts` — type system. `StateTaxRule` is a discriminated union
  (`none | flat | progressive`) that makes the state dispatch exhaustive.
- `lib/tax/calculate.ts` — pure, side-effect-free calculation engine.
- `data/federal.ts` — 2025 federal brackets + FICA constants.
- `data/states/all-states.ts` — all 51 jurisdictions (Tax Foundation 2025).
- `components/Calculator.tsx` — the live-updating UI, wired to the engine.
- `hooks/useShareableUrl.ts` — encodes inputs to query params for sharing.
- `__tests__/calculate.test.ts` — engine unit tests.

## Accuracy / scope

Estimates only, not tax advice. Federal brackets, FICA (incl. additional
Medicare surtax), and state income tax. Does NOT model: local income taxes,
tax-benefit recapture (CT/NY), CA/MN investment surtaxes, deduction/exemption
phase-outs, credits, or AMT. MFJ doubles single brackets where a state doesn't
publish separate ones; HoH/MFS approximate single. See the header comment in
`all-states.ts` for the full list of simplifications.
