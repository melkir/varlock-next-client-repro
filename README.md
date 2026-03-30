# Varlock Next Client Repro

Minimal Next.js 16 + Varlock repro for a client-side env mismatch.

## Setup

```bash
bun install
bun run dev
```

## Expected

- Server component can read `ENV.NEXT_PUBLIC_TEST_VALUE`
- Client component can read `ENV.NEXT_PUBLIC_TEST_VALUE`
- Client component can read `process.env.NEXT_PUBLIC_TEST_VALUE`

## Observed

- Server component reads `ENV.NEXT_PUBLIC_TEST_VALUE`
- Client component reads `process.env.NEXT_PUBLIC_TEST_VALUE`
- Client component may see `ENV.NEXT_PUBLIC_TEST_VALUE` as missing

## Relevant files

- `.env.schema`
- `next.config.ts`
- `bunfig.toml`
- `app/page.tsx`
- `app/client-probe.tsx`
