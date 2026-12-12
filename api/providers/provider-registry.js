/**
 * NaRye Engine Provider Registry
 * ------------------------------
 * Central registry for provider adapters.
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
  return Object.values(providers).map((provider) => ({
    name: provider.name,
    status: provider.status,
    capabilities: provider.capabilities,
  }));
}
