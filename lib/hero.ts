import fs from "fs";
import path from "path";

/**
 * Hero slider images = every image in public/images/backgrounds/hero/,
 * in file-name order (slide-1, slide-2, ... slide-10). Any of
 * .jpg .jpeg .png .webp .avif works — just drop files in and rebuild.
 */
const DIR = path.join(process.cwd(), "public", "images", "backgrounds", "hero");
const EXT = /\.(jpe?g|png|webp|avif)$/i;
const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

export function getHeroSlides(): string[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => EXT.test(f))
    .sort(collator.compare)
    .map((f) => `/images/backgrounds/hero/${encodeURIComponent(f)}`);
}
