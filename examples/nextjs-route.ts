import { OnyxcinePdf, OnyxcinePdfError } from "onyxcine-pdf";

const pdf = new OnyxcinePdf({
  apiKey: process.env.ONYXCINE_PDF_API_KEY,
});

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as Record<string, unknown>;
    const result = await pdf.renderTemplate("invoice", data);

    return new Response(new Uint8Array(result.bytes), {
      status: 200,
      headers: {
        "Content-Type": result.contentType,
        "Content-Disposition": 'inline; filename="invoice.pdf"',
        "Cache-Control": "no-store",
        ...(result.creditsRemaining !== undefined
          ? { "X-Credits-Remaining": String(result.creditsRemaining) }
          : {}),
      },
    });
  } catch (err) {
    if (err instanceof OnyxcinePdfError) {
      return Response.json(
        { error: err.code, message: err.message, creditRefunded: err.creditRefunded },
        { status: err.status || 502 },
      );
    }
    return Response.json(
      { error: "render_failed", message: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 },
    );
  }
}
