# Form 4 Alert Bot Starter

Monitor Form 4 filings and use the results as inputs to an insider-activity alert workflow.

## Quick Start

```bash
cp .env.example .env
bun install
bun run start -- --ticker NVDA
```

## Required Environment

- `SECAPI_API_KEY`: your secapi.ai API key.
- `SECAPI_BASE_URL`: defaults to `https://api.secapi.ai`.

## What It Does

- Searches recent Form 4 filings for a ticker.
- Outputs filing metadata for enrichment and alert routing.

## Links

- Workflow: https://secapi.ai/workflows/insider-trading-monitor
- Documentation: https://docs.secapi.ai/evaluate/insider-trading-api
- Sandbox: https://secapi.ai/sandbox
- Sign up: https://secapi.ai/signup

## Caveats

- Form 4 activity needs transaction-level and issuer context.
- This example is not investment advice or a complete compliance-monitoring system.
