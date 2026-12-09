import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
dotenv.config({ path: path.join(root, ".env") });

function readPort(): number {
  const raw = process.env["PORT"] ?? "8090";
  const port = Number(raw);
  return Number.isFinite(port) ? port : 8090;
}

export const env = {
  port: readPort(),
  host: process.env["HOST"] ?? "0.0.0.0",
} as const;