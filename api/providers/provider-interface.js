/**
 * NaRye Engine Provider Interface
 * -------------------------------
 * Common contract for every music/AI provider.
 *
 * A provider may be AIR, Suno, Gemini, or a future proprietary
 * NaRye model. The rest of the application should depend on
 * this contract rather than provider-specific APIs.
 */

export const PROVIDER_ACTIONS = Object.freeze([
  "analyze-demo",
  "generate-demo",
  "rebuild-from-demo",
  "generate-stems",
  "suggest-arrangement",
]);

export function createProvider({
  name,
  status = "not-configured",
  capabilities = [],
  execute,
}) {
  if (!name) throw new Error("Provider name is required.");
  if (typeof execute !== "function") {
    throw new Error(`Provider "${name}" must implement execute().`);
  }

  const supported = new Set(capabilities);

  for (const action of supported) {
    if (!PROVIDER_ACTIONS.includes(action)) {
      throw new Error(
        `Provider "${name}" declares unsupported action "${action}".`
      );
    }
  }

  return Object.freeze({
    name,
    status,
    capabilities: [...supported],

    supports(action) {
      return supported.has(action);
    },

    async executeAction(action, payload = {}) {
      if (!supported.has(action)) {
        throw new Error(
          `Provider "${name}" does not support "${action}".`
        );
      }

      return execute({ action, payload });
    },
  });
}
