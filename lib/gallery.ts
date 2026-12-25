import fs from "fs";
import path from "path";
import crypto from "crypto";
import { programs } from "./content";

/**
 * Gallery = every image found in public/images/gallery/<program-slug>/.
 * Drop photos into those folders and rebuild — nothing else to edit.
 *
 * Only photos placed in those folders are shown, and all of them are shown.
 * The one exception: the exact same file placed in two gallery folders is
 * shown once (the first program, in the order of lib/content.ts).
 * Optional captions: add a captions.json in a folder, e.g.
 *    { "borehole-opening.jpg": "Opening the new borehole at Dadin Kowa" }
 */

export type GalleryItem = { id: string; src: string; label: string; program: string };
export type GalleryGroup = { slug: string; name: string; images: GalleryItem[] };

const ROOT = path.join(process.cwd(), "public", "images");
const EXT = /\.(jpe?g|png|webp|avif)$/i;
const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

const hashFile = (file: string) =>
  crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex");

function prettify(filename: string) {
  const base = filename
    .replace(EXT, "")
    .replace(/^\d+[-_.\s]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return base ? base.charAt(0).toUpperCase() + base.slice(1) : "";
}

let cache: GalleryGroup[] | null = null;

export function getGalleryGroups(): GalleryGroup[] {
  if (cache && process.env.NODE_ENV === "production") return cache;

  const seen = new Set<string>();
  const groups = programs.map((p) => {
    const dir = path.join(ROOT, "gallery", p.slug);
    let captions: Record<string, string> = {};
    try {
      captions = JSON.parse(fs.readFileSync(path.join(dir, "captions.json"), "utf8"));
    } catch {}

    const images: GalleryItem[] = (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
      .filter((f) => EXT.test(f))
      .sort(collator.compare)
      .filter((f) => {
        const h = hashFile(path.join(dir, f));
        if (seen.has(h)) return false;
        seen.add(h);
        return true;
      })
      .map((f) => ({
        id: `${p.slug}/${f}`,
        src: `/images/gallery/${p.slug}/${encodeURIComponent(f)}`,
        label: captions[f] || prettify(f) || `${p.name} photo`,
        program: p.name,
      }));

    return { slug: p.slug, name: p.name, images };
  });

  cache = groups;
  return groups;
}

/** Up to `n` gallery photos for previews, taken round-robin across programs. */
export function getGalleryPreview(n: number): GalleryItem[] {
  const lists = getGalleryGroups().map((g) => [...g.images]);
  const out: GalleryItem[] = [];
  while (out.length < n && lists.some((l) => l.length)) {
    for (const l of lists) {
      const item = l.shift();
      if (item && out.length < n) out.push(item);
    }
  }
  return out;
}
