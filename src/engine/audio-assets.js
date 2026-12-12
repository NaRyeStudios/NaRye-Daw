/**
 * NaRye Audio Assets
 * ------------------
 * Browser-side bridge for importing audio into NaRye's asset layer.
 */

function getFormat(file) {
  const name = file?.name || "";
  const extension = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
  return extension || String(file?.type || "").split("/")[1] || "audio";
}

export async function uploadAudioAsset(file) {
  if (!(file instanceof File)) {
    throw new TypeError("uploadAudioAsset expects a File.");
  }

  if (!file.type.startsWith("audio/")) {
    throw new Error("Please choose an audio file.");
  }

  const response = await fetch("/api/audio-assets", {
    method: "POST",
    headers: {
      "Content-Type": file.type,
      "X-NaRye-Filename": encodeURIComponent(file.name),
      "X-NaRye-Size": String(file.size),
      "X-NaRye-Format": getFormat(file),
    },
    body: file,
  });

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(result.error || "Audio asset upload failed.");
  }

  return result.asset;
}

export async function uploadAndAnalyzeDemo(file, analysis = {}) {
  const audioAsset = await uploadAudioAsset(file);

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
