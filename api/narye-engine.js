/**
 * NaRye Engine API
 * ----------------
 * Server-side orchestration endpoint for the NaRye DAW.
 *
 * The browser talks only to NaRye Engine.
 * Provider adapters live behind this endpoint.
 */

import { getProvider, listProviders } from "./providers/provider-registry.js";
import { getOperationContract, listOperations } from "./operations/contracts.js";
import { isAudioAsset } from "./operations/audio-assets.js";

export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({
      ok: true,
      engine: "narye-engine",
      version: "0.3.0",
      status: "ready",
      providers: listProviders(),
      operations: listOperations(),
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
    const providerName = body.provider || payload.provider || null;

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

    const operation = getOperationContract(action);

    if (action === "analyze-demo" && !isAudioAsset(payload.audioAsset)) {
      return res.status(400).json({
        ok: false,
        error: "analyze-demo requires a valid NaRye audioAsset reference.",
        code: "INVALID_AUDIO_ASSET",
      });
    }

    if (!providerName) {
      return res.status(200).json({
        ok: true,
        engine: "narye-engine",
        action,
        status: "route-ready",
        provider: null,
        availableProviders: listProviders(),
        operation,
        message:
          "NaRye Engine is ready to route this action. Choose a provider when provider execution is needed.",
      });
    }

    const provider = getProvider(providerName);

    try {
      const result = await provider.executeAction(action, payload);

      return res.status(200).json({
        ok: true,
        engine: "narye-engine",
        action,
        provider: provider.name,
        status: "completed",
        operation,
        result,
      });
    } catch (providerError) {
      return res.status(501).json({
        ok: false,
        engine: "narye-engine",
        action,
        provider: provider.name,
        status: provider.status,
        error:
          providerError instanceof Error
            ? providerError.message
            : "Provider execution is not configured.",
      });
    }
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "NaRye Engine request failed.",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
