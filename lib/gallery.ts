import fs from "fs";
import path from "path";
import crypto from "crypto";
import { programs } from "./content";

/**
 * Gallery = every image found in public/images/gallery/<folder>/.
 * The four program folders always appear (in the order of lib/content.ts).
 * Any other folder you create there (e.g. "outreach") is picked up
 * automatically, named after the folder, and listed after the programs.
 * Drop photos in and rebuild — nothing else to edit.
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

function folderTitle(folder: string) {
  return folder
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Program folders first, then any extra folders found in the gallery directory. */
function getFolders(): { dir: string; slug: string; name: string; always: boolean }[] {
  const base = path.join(ROOT, "gallery");
  const known = new Set(programs.map((p) => p.slug));
  const extra = (fs.existsSync(base) ? fs.readdirSync(base, { withFileTypes: true }) : [])
    .filter((e) => e.isDirectory() && !e.name.startsWith(".") && !known.has(e.name))
    .map((e) => e.name)
    .sort(collator.compare);
  return [
    ...programs.map((p) => ({ dir: p.slug, slug: p.slug, name: p.name, always: true })),
    ...extra.map((f) => ({
      dir: f,
      slug: f.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || f,
      name: folderTitle(f),
      always: false,
    })),
  ];
}

let cache: GalleryGroup[] | null = null;

export function getGalleryGroups(): GalleryGroup[] {
  if (cache && process.env.NODE_ENV === "production") return cache;

  const seen = new Set<string>();
  const groups = getFolders().map((p) => {
    const dir = path.join(ROOT, "gallery", p.dir);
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
        id: `${p.dir}/${f}`,
        src: `/images/gallery/${encodeURIComponent(p.dir)}/${encodeURIComponent(f)}`,
        label: captions[f] || prettify(f) || `${p.name} photo`,
        program: p.name,
      }));

    return { slug: p.slug, name: p.name, images, always: p.always };
  })
    // extra folders only appear once they contain photos
    .filter((g) => g.always || g.images.length > 0)
    .map(({ always, ...g }) => g);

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
