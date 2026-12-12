/**
 * NaRye Engine API
 * ----------------
 * Vercel/Node serverless endpoint for the NaRye DAW.
 *
 * This endpoint is intentionally provider-neutral. AIR, Suno, Gemini,
 * and future NaRye models should be connected behind this API rather
 * than called directly by the browser.
 */

export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({
      ok: true,
      engine: "narye-engine",
      version: "0.1.0",
      status: "ready",
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({
      ok: false,
      error: "Method not allowed",
    });
  }

  try {
    const body = req.body || {};
    const action = body.action;
    const payload = body.payload || {};

    const supportedActions = new Set([
      "analyze-demo",
      "generate-demo",
      "rebuild-from-demo",
      "generate-stems",
      "suggest-arrangement",
    ]);

    if (!supportedActions.has(action)) {
      return res.status(400).json({
        ok: false,
        error: "Unsupported NaRye Engine action.",
        action,
        supportedActions: [...supportedActions],
      });
    }

    /*
     * Provider routing will be added here.
     *
     * Example future flow:
     * NaRye DAW -> NaRye Engine -> provider adapter -> AIR/Suno/Gemini/NaRye model
     *
     * No provider API keys belong in the browser.
     */
    return res.status(200).json({
      ok: true,
      engine: "narye-engine",
      action,
      status: "accepted",
      provider: null,
      payload,
      message: "NaRye Engine accepted the request. Provider routing is not configured yet.",
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "NaRye Engine request failed.",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
