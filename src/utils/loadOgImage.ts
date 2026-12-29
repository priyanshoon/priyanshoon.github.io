import { readFileSync } from "node:fs";
import path from "node:path";

export function loadImageDataUri(
  publicPath: string,
  mimeType = "image/png"
): string {
  const file = readFileSync(path.join(process.cwd(), "public", publicPath));

  return `data:${mimeType};base64,${file.toString("base64")}`;
}
