/**
 * Gemini provider adapter.
 *
 * Gemini can be used as an underlying intelligence service for
 * analysis, planning, metadata, lyrics assistance, or routing.
 * It does not become the identity of NaRye Engine.
 *
 * Credentials remain server-side.
 */

const geminiProvider = {
  name: "gemini",
  status: "not-configured",

  async execute({ action, payload }) {
    throw new Error(
      `Gemini provider is registered but not configured for "${action}".`
    );
  },
};

export default geminiProvider;
