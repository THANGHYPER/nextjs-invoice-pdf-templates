import { OnyxcinePdf, OnyxcinePdfError } from "onyxcine-pdf";

export interface Env {
  ONYXCINE_PDF_API_KEY: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST") {
      return Response.json({ error: "method_not_allowed" }, { status: 405 });
    }

    try {
      const payload = (await request.json()) as {
        template?: "invoice" | "receipt" | "ai-report" | "proposal" | "certificate";
        data?: Record<string, unknown>;
      };

      const pdf = new OnyxcinePdf({ apiKey: env.ONYXCINE_PDF_API_KEY });
      const result = await pdf.renderTemplate(
        payload.template ?? "invoice",
        payload.data ?? {},
      );

      return new Response(new Uint8Array(result.bytes), {
        status: 200,
        headers: {
          "Content-Type": result.contentType,
          "Content-Disposition": `attachment; filename="${result.filename}"`,
          "Cache-Control": "no-store",
        },
      });
    } catch (err) {
      if (err instanceof OnyxcinePdfError) {
        return Response.json(
          { error: err.code, message: err.message },
          { status: err.status || 502 },
        );
      }
      return Response.json(
        { error: err instanceof Error ? err.message : "Unknown error" },
        { status: 500 },
      );
    }
  },
};
