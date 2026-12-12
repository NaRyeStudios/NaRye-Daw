/**
 * NaRye Audio Asset Contract
 * --------------------------
 * Canonical shape shared by upload and engine workflows.
 */

export const AUDIO_ASSET_CONTRACT = Object.freeze({
  required: ["id", "kind", "filename", "format", "mimeType", "storage", "createdAt"],
  storage: ["provider", "pathname", "url"],
});

export function isAudioAsset(value) {
  return Boolean(
    value &&
      value.kind === "audio" &&
      typeof value.id === "string" &&
      typeof value.filename === "string" &&
      typeof value.mimeType === "string" &&
      value.storage &&
      typeof value.storage.url === "string",
  );
}
