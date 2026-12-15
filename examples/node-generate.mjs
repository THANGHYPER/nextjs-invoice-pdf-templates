import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { OnyxcinePdf } from "onyxcine-pdf";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const templateId = process.argv[2] || "invoice";

async function main() {
  const apiKey = process.env.ONYXCINE_PDF_API_KEY;
  if (!apiKey) {
    throw new Error("Set ONYXCINE_PDF_API_KEY first (50 free/mo at https://onyxcine.com/pdf#api-keys).");
  }

  const templatePath = path.resolve(__dirname, "..", "templates", `${templateId}.json`);
  const data = JSON.parse(await readFile(templatePath, "utf8"));
  const client = new OnyxcinePdf({ apiKey });

  if (templateId === "og-card") {
    const res = await client.renderOgImage({ template: "og-card", data, options: { type: "png" } });
    const out = path.resolve(process.cwd(), "og-card.png");
    await writeFile(out, res.bytes);
    console.log(`Saved ${out} (${res.byteLength} bytes)`);
    return;
  }

  const res = await client.renderTemplate(templateId, data);
  const out = path.resolve(process.cwd(), `${templateId}.pdf`);
  await writeFile(out, res.bytes);
  console.log(`Saved ${out} (${res.byteLength} bytes, credits remaining: ${res.creditsRemaining ?? "n/a"})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
