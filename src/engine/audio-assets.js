/**
 * NaRye Audio Assets
 * ------------------
 * Browser-side bridge for importing audio into NaRye's asset layer.
 *
 * Large files upload directly from the browser to Vercel Blob.
 * The NaRye API only issues the scoped upload authorization.
 */

function getFormat(file) {
  const name = file?.name || "";
  const extension = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
  return extension || String(file?.type || "").split("/")[1] || "audio";
}

function makeAssetId() {
  if (globalThis.crypto?.randomUUID) {
    return "asset_" + globalThis.crypto.randomUUID().replace(/-/g, "");
  }
  return "asset_" + Math.random().toString(36).slice(2, 14);
}

function safeName(name = "audio") {
  return String(name)
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120) || "audio";
}

async function getUploadClient() {
  return import("@vercel/blob/client");
}

export async function uploadAudioAsset(file, { onProgress } = {}) {
  if (!(file instanceof File)) {
    throw new TypeError("uploadAudioAsset expects a File.");
  }

  if (!file.type.startsWith("audio/")) {
    throw new Error("Please choose an audio file.");
  }

  const assetId = makeAssetId();
  const filename = safeName(file.name);
  const format = getFormat(file);
  const pathname = "narye/audio/" + assetId + "/" + filename;
  const metadata = {
    assetId,
    filename,
    format,
    mimeType: file.type,
    sizeBytes: file.size,
  };

  const { upload } = await getUploadClient();
  const blob = await upload(pathname, file, {
    access: "public",
    handleUploadUrl: "/api/audio-assets",
    clientPayload: JSON.stringify(metadata),
    multipart: true,
    onUploadProgress: onProgress
      ? (event) => onProgress(event.percentage)
      : undefined,
  });

  return {
    id: assetId,
    kind: "audio",
    filename,
    format,
    mimeType: file.type,
    sizeBytes: file.size,
    storage: {
      provider: "vercel-blob",
      pathname: blob.pathname,
      url: blob.url,
    },
    createdAt: new Date().toISOString(),
  };
}

export async function uploadAndAnalyzeDemo(file, analysis = {}, options = {}) {
  const audioAsset = await uploadAudioAsset(file, options);

  const response = await fetch("/api/narye-engine", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      engine: "narye-engine",
      action: "analyze-demo",
      payload: {
        audioAsset,
        analysis,
      },
    }),
  });

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(result.error || "NaRye demo analysis request failed.");
  }

  return {
    audioAsset,
    analysis: result.result || result,
  };
}

export default {
  uploadAudioAsset,
  uploadAndAnalyzeDemo,
};
