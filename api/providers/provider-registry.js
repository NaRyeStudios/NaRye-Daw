/**
 * NaRye Engine Provider Registry
 * ------------------------------
 * Server-side provider adapters for NaRye Engine.
 *
 * Providers are intentionally isolated from the DAW and browser.
 * Add real API calls inside an adapter only after the provider's
 * authorized API contract and credentials are configured.
 */

import airProvider from "./air.js";
import sunoProvider from "./suno.js";
import geminiProvider from "./gemini.js";

const providers = {
  air: airProvider,
  suno: sunoProvider,
  gemini: geminiProvider,
};

export function getProvider(name) {
  const key = String(name || "").toLowerCase();

  if (!providers[key]) {
    throw new Error(`Unknown NaRye Engine provider: ${key || "none"}`);
  }

  return providers[key];
}

export function listProviders() {
  return Object.keys(providers);
}
