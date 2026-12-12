/**
 * NaRye Engine
 * -------------
 * Provider-agnostic orchestration layer for NaRye DAW.
 *
 * NaRye Engine is the application-owned interface between the DAW
 * and any external or proprietary AI/music services.
 *
 * Important:
 * - Provider API keys must stay server-side.
 * - The browser talks to NaRye Engine, not directly to AIR, Suno, Gemini, etc.
 * - External providers are adapters, not the core architecture.
 */

export class NaRyeEngine {
  constructor({ transport } = {}) {
    this.transport =
      transport ||
      (async ({ engine, action, payload }) => {
        const response = await fetch("/api/narye-engine", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ engine, action, payload }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "NaRye Engine request failed.");
        }

        return result;
      });
  }

  setTransport(transport) {
    this.transport = transport;
  }

  async request(action, payload = {}) {
    if (!this.transport) {
      throw new Error("NaRye Engine transport is not configured.");
    }

    return this.transport({
      engine: "narye-engine",
      action,
      payload,
    });
  }

  analyzeDemo(audioAsset, analysis = {}) {
    return this.request("analyze-demo", { audioAsset, analysis });
  }

  generateDemo(parameters = {}) {
    return this.request("generate-demo", parameters);
  }

  rebuildFromDemo(parameters = {}) {
    return this.request("rebuild-from-demo", parameters);
  }

  generateStems(parameters = {}) {
    return this.request("generate-stems", parameters);
  }

  suggestArrangement(parameters = {}) {
    return this.request("suggest-arrangement", parameters);
  }
}

export default NaRyeEngine;
