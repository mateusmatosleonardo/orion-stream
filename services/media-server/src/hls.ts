import express, { type Express } from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Pasta onde o FFmpeg grava playlists e segmentos HLS (`output/`). */
export const outputRoot = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "output",
);

export function mountHls(app: Express): void {
  app.use(
    "/output",
    express.static(outputRoot, {
      setHeaders(res, filePath) {
        if (filePath.endsWith(".m3u8")) {
          res.setHeader("Content-Type", "application/vnd.apple.mpegurl");
          res.setHeader("Cache-Control", "no-cache");
        } else if (filePath.endsWith(".ts")) {
          res.setHeader("Content-Type", "video/mp2t");
        } else if (filePath.endsWith(".m4s")) {
          res.setHeader("Content-Type", "video/iso.segment");
        }
      },
    })
  );
}
