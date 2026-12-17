# Next.js, Cloudflare Workers & n8n Invoice PDF Templates (Zero Puppeteer)

Production-ready JSON document schemas and copy-paste runtime starters for **invoices, payment receipts, executive AI markdown reports, client proposals, completion certificates, and `1200x630` Open Graph PNG cards** using the zero-dependency [`onyxcine-pdf`](https://www.npmjs.com/package/onyxcine-pdf) SDK (`0 KB` Chromium bundle).

- **Live Invoice Template Guide & Schema Preview:** https://onyxcine.com/pdf/templates/invoice-pdf-api
- **Interactive Playground & Free API Key (50 renders/mo, 15s Email OTP, no card, code `FOUNDING15` for 15% off direct plans):** https://onyxcine.com/pdf#api-keys
- **RapidAPI Hub (1-Click PayPal / Card Billing):** https://rapidapi.com/StudioOnyxcine/api/onyxcine-pdf-og-image-api
- **Open CC-BY-4.0 Serverless Bundle & TCO Benchmark:** https://onyxcine.com/pdf/benchmark

## Why Use JSON Templates Instead of Bundling Chromium?

| Stack | Serverless Bundle Overhead | Cold Start / Container Ops | Pricing & Credit Expiry |
|---|---|---|---|
| **Onyxcine PDF (`onyxcine-pdf`)** | **`0 KB` Chromium** (native `fetch()`) | **`15–20 ms`** edge worker startup, `0` Docker | `50` free/mo · `$15/mo` (`3,000`, `2x` rollover) · `$19` `5K` pack (never expires) |
| **Puppeteer / `@sparticuz/chromium`** | `55–300 MB` compressed binary | Hits Vercel/Cloudflare bundle & RAM limits | Infrastructure + retry engineering |
| **Gotenberg (Self-Hosted Docker)** | `1.2+ GB` container image | Cannot run on Workers/Vercel; always-on VPS | Fixed `$40–$50+/mo` server floor even at zero traffic |

## 3-Step Quick Start

### 1. Grab a Free API Key (No Credit Card)
Get `50 free renders/month` in ~15 seconds via 6-digit email OTP at https://onyxcine.com/pdf#api-keys and export:

```bash
export ONYXCINE_PDF_API_KEY="oxpdf_live_..."
```

### 2. Install the Zero-Dep SDK & Run Any Sample Template

```bash
npm install onyxcine-pdf
node examples/node-generate.mjs invoice
node examples/node-generate.mjs og-card
```

### 3. Drop Into Next.js, Cloudflare Workers, n8n, or Claude/Cursor MCP
- **Next.js App Router (`app/api/invoice/route.ts`):** See [`examples/nextjs-route.ts`](./examples/nextjs-route.ts)
- **Cloudflare Workers (`fetch()`):** See [`examples/cloudflare-worker.ts`](./examples/cloudflare-worker.ts)
- **n8n Community Node (`n8n-nodes-onyxcine-pdf`):** Install `n8n-nodes-onyxcine-pdf` in n8n Community Nodes and import [`examples/n8n-invoice-workflow.json`](./examples/n8n-invoice-workflow.json)
- **Claude Desktop / Cursor (`onyxcine-pdf-mcp`):** `npx -y onyxcine-pdf-mcp`

## Included JSON Templates (`templates/`)

1. [`templates/invoice.json`](./templates/invoice.json) — Multi-line B2B tax invoice with subtotal/tax/discount math & payment link
2. [`templates/receipt.json`](./templates/receipt.json) — Single-page SaaS / Polar / Stripe payment confirmation receipt
3. [`templates/ai-report.json`](./templates/ai-report.json) — Executive AI & n8n brief combining KPI cards with GFM Markdown tables
4. [`templates/proposal.json`](./templates/proposal.json) — Agency proposal / SOW with deliverables & phased pricing
5. [`templates/certificate.json`](./templates/certificate.json) — Landscape completion credential with verification ID
6. [`templates/og-card.json`](./templates/og-card.json) — `1200x630` PNG/WebP Open Graph social preview card

## Related Packages & Docs

- **SDK (ESM + CJS):** [`onyxcine-pdf` on npm](https://www.npmjs.com/package/onyxcine-pdf) · [GitHub](https://github.com/THANGHYPER/onyxcine-pdf)
- **MCP Server (5 tools):** [`onyxcine-pdf-mcp` on npm](https://www.npmjs.com/package/onyxcine-pdf-mcp) · [GitHub](https://github.com/THANGHYPER/onyxcine-pdf-mcp)
- **n8n Community Node:** [`n8n-nodes-onyxcine-pdf` on npm](https://www.npmjs.com/package/n8n-nodes-onyxcine-pdf) · [GitHub](https://github.com/THANGHYPER/n8n-nodes-onyxcine-pdf)
- **GitHub Action (CI/CD):** [Onyxcine PDF & OG Image Generator on GitHub Marketplace](https://github.com/marketplace/actions/onyxcine-pdf-og-image-generator) · [GitHub](https://github.com/THANGHYPER/onyxcine-pdf-action)
- **API Reference:** https://onyxcine.com/pdf/docs

## Tests

```bash
npm test
```

## License

MIT
