import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const TEMPLATE_CHECKS = [
  { file: "invoice.json", requiredKeys: ["brandName", "invoiceNumber", "items", "currency"] },
  { file: "receipt.json", requiredKeys: ["brandName", "receiptNumber", "items", "customerEmail"] },
  { file: "ai-report.json", requiredKeys: ["brandName", "title", "metrics", "markdownBody"] },
  { file: "proposal.json", requiredKeys: ["brandName", "projectTitle", "deliverables", "pricing"] },
  { file: "certificate.json", requiredKeys: ["organization", "title", "recipientName", "certificateId"] },
  { file: "og-card.json", requiredKeys: ["theme", "badge", "title", "subtitle", "domain"] },
];

test("all 6 JSON templates parse cleanly and contain required domain fields without secrets", async () => {
  for (const spec of TEMPLATE_CHECKS) {
    const raw = await readFile(path.join(root, "templates", spec.file), "utf8");
    assert.ok(!raw.includes("oxpdf_live_"), `${spec.file} must not contain live API keys`);
    const parsed = JSON.parse(raw);
    for (const key of spec.requiredKeys) {
      assert.ok(key in parsed, `${spec.file} missing required field: ${key}`);
    }
  }
});

test("n8n workflow uses official n8n-nodes-onyxcine-pdf community node and schema", async () => {
  const raw = await readFile(path.join(root, "examples", "n8n-invoice-workflow.json"), "utf8");
  assert.ok(!raw.includes("oxpdf_live_"), "n8n workflow must not contain hardcoded live API keys");
  const wf = JSON.parse(raw);
  const pdfNode = wf.nodes.find((n) => n.type === "n8n-nodes-onyxcine-pdf.onyxcinePdf");
  assert.ok(pdfNode, "Missing n8n-nodes-onyxcine-pdf.onyxcinePdf node");
  assert.equal(pdfNode.parameters.operation, "renderTemplate");
  assert.equal(pdfNode.parameters.template, "invoice");
  assert.equal(pdfNode.parameters.dataJson, "={{ JSON.stringify($json) }}");
  assert.equal(pdfNode.credentials.onyxcinePdfApi.name, "Onyxcine PDF API");
});

test("code examples exist, use env vars, and import onyxcine-pdf", async () => {
  for (const file of ["nextjs-route.ts", "cloudflare-worker.ts", "node-generate.mjs"]) {
    const src = await readFile(path.join(root, "examples", file), "utf8");
    assert.ok(src.includes('from "onyxcine-pdf"'), `${file} must import from onyxcine-pdf`);
    assert.ok(src.includes("ONYXCINE_PDF_API_KEY"), `${file} must read ONYXCINE_PDF_API_KEY from env`);
    assert.ok(!src.includes("oxpdf_live_"), `${file} must not hardcode live API keys`);
  }
});
