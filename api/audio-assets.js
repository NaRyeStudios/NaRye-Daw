/**
 * NaRye Audio Asset Upload API
 * ----------------------------
 * Generates scoped Vercel Blob client-upload tokens.
 *
 * Audio bytes do not pass through the Vercel Function. The browser uploads
 * directly to Blob, which avoids serverless request-size limits. The API
 * returns only the scoped upload authorization needed for that one asset.
 */

import { handleUpload } from "@vercel/blob/client";
import crypto from "node:crypto";

function safeName(name = "audio") {
  return String(name)
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120) || "audio";
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).json({
      ok: false,
      error: "NaRye audio storage is not configured.",
      code: "AUDIO_STORAGE_NOT_CONFIGURED",
    });
  }

  try {
    const body = req.body || {};
    const pathname = String(body.pathname || "");
    const clientPayload = body.clientPayload || null;

    if (!pathname.startsWith("narye/audio/")) {
      return res.status(400).json({
        ok: false,
        error: "Invalid NaRye audio asset path.",
      });
    }

    const jsonResponse = await handleUpload({
      token: process.env.BLOB_READ_WRITE_TOKEN,
      request: req,
      body,
      onBeforeGenerateToken: async (requestedPathname, requestedPayload) => {
        if (requestedPathname !== pathname) {
          throw new Error("Upload pathname mismatch.");
        }

        let metadata;
        try {
          metadata = JSON.parse(requestedPayload || clientPayload || "{}");
        } catch {
          throw new Error("Invalid audio asset metadata.");
        }

        const filename = safeName(metadata.filename || "audio");

        return {
          allowedContentTypes: [String(metadata.mimeType || "audio/*")],
          maximumSizeInBytes: 5 * 1024 * 1024 * 1024,
          validUntil: Math.floor(Date.now() / 1000) + 15 * 60,
          tokenPayload: JSON.stringify({
            assetId: metadata.assetId,
            filename,
            format: metadata.format,
          }),
        };
      },
      onUploadCompleted: async ({ blob }) => {
        // The upload response itself is the canonical asset record for now.
        // Project persistence will be added with the project/version layer.
        return blob;
      },
    });

    return res.status(200).json(jsonResponse);
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "NaRye audio upload authorization failed.",
      message: error instanceof Error ? error.message : "Unknown upload error.",
    });
  }
}
