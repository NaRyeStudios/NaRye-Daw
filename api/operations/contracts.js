/**
 * NaRye Engine Operation Contracts
 * --------------------------------
 * Canonical request/response shapes for music operations.
 *
 * Audio/media is represented by an asset reference rather than raw
 * binary data in the JSON API. Storage/upload is a separate concern.
 */

export const OPERATION_CONTRACTS = Object.freeze({
  "analyze-demo": {
    description: "Analyze an uploaded or stored demo and return musical structure.",
    input: ["audioAsset", "analysis"],
    output: [
      "tempo",
      "key",
      "timeSignature",
      "duration",
      "sections",
      "chords",
      "melody",
      "lyrics",
      "instrumentation",
      "productionNotes",
    ],
  },

  "generate-demo": {
    description: "Generate a new musical demo from structured creative parameters.",
    input: ["prompt", "lyrics", "genre", "mood", "bpm", "key", "timeSignature", "duration"],
    output: ["audioAsset", "stems", "metadata"],
  },

  "rebuild-from-demo": {
    description: "Reconstruct a demo into a new production using its analyzed musical information.",
    input: ["audioAsset", "analysis", "preserve", "changes", "target"],
    output: ["audioAsset", "stems", "analysis", "metadata"],
  },

  "generate-stems": {
    description: "Create or separate production stems from a source asset.",
    input: ["audioAsset", "stemTypes", "format"],
    output: ["stems", "metadata"],
  },

  "suggest-arrangement": {
    description: "Create an arrangement plan from musical structure and creative direction.",
    input: ["analysis", "lyrics", "targetDuration", "style", "instructions"],
    output: ["sections", "transitions", "instrumentation", "automation", "notes"],
  },
});

export function getOperationContract(action) {
  const contract = OPERATION_CONTRACTS[action];

  if (!contract) {
    throw new Error(`Unknown NaRye Engine operation: ${action || "none"}`);
  }

  return contract;
}

export function listOperations() {
  return Object.entries(OPERATION_CONTRACTS).map(([name, contract]) => ({
    name,
    description: contract.description,
    input: contract.input,
    output: contract.output,
  }));
}
