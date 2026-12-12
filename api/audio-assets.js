/**
 * NaRye Audio Asset API
 * ----------------------
 * Uploads an audio file to the NaRye-owned storage boundary and returns
 * a stable asset reference for NaRye Engine operations.
 *
 * Storage is intentionally isolated from the engine. The current adapter
 * uses Vercel Blob; the engine only receives the returned audioAsset object.
 */

import { put } from "@vercel/blob";
import crypto from "node:crypto";

export const config = {
  api: {
    bodyParser: false,
  },
};

const MAX_AUDIO_BYTES = 100 * 1024 * 1024;

function sanitizeFilename(name = "audio") {
  return String(name)
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120) || "audio";
}

function parseSize(value) {
  const size = Number(value);
  return Number.isFinite(size) && size >= 0 ? size : null;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  const contentType = String(req.headers["content-type"] || "");
  const filename = sanitizeFilename(req.headers["x-narye-filename"] || "audio");
  const declaredSize = parseSize(req.headers["x-narye-size"]);
  const format = String(req.headers["x-narye-format"] || "").trim().toLowerCase();

  if (!contentType.startsWith("audio/")) {
    return res.status(415).json({
      ok: false,
      error: "Audio uploads must use an audio/* content type.",
    });
  }

  if (declaredSize !== null && declaredSize > MAX_AUDIO_BYTES) {
    return res.status(413).json({
      ok: false,
      error: "Audio file exceeds the 100 MB upload limit.",
      maxBytes: MAX_AUDIO_BYTES,
    });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).json({
      ok: false,
      error: "NaRye audio storage is not configured.",
      code: "AUDIO_STORAGE_NOT_CONFIGURED",
    });
  }

  const assetId = `asset_${crypto.randomUUID().replace(/-/g, "")}`;
  const pathname = `narye/audio/${assetId}/${filename}`;

  try {
    const blob = await put(pathname, req, {
      access: "public",
      contentType,
      addRandomSuffix: false,
    });

    const audioAsset = {
      id: assetId,
      kind: "audio",
      filename,
      format: format || contentType.split("/")[1] || "audio",
      mimeType: contentType,
      sizeBytes: declaredSize,
      storage: {
        provider: "vercel-blob",
        pathname: blob.pathname,
        url: blob.url,
      },
      createdAt: new Date().toISOString(),
    };

    return res.status(201).json({
      ok: true,
      asset: audioAsset,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "NaRye audio asset upload failed.",
      message: error instanceof Error ? error.message : "Unknown storage error.",
    });
  }
}
