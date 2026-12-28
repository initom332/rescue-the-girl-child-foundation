import fs from "fs";
import path from "path";

const EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

/**
 * Looks for an image in /public without you having to know the extension.
 * findImage("/images/cards/projects/water-point") finds water-point.jpg, .jpeg, .png, .webp or .avif.
 * Pass several paths to try them in order. Returns undefined when nothing exists,
 * so the page can fall back to the colour block instead of a broken image.
 */
export function findImage(...bases: string[]): string | undefined {
  for (const base of bases) {
    for (const ext of EXTENSIONS) {
      if (fs.existsSync(path.join(process.cwd(), "public", base + ext))) return base + ext;
    }
  }
  return undefined;
}
