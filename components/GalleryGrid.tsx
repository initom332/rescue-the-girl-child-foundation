"use client";

import { useMemo, useState } from "react";
import Visual from "./Visual";
import Photo from "./Photo";
import type { GalleryImage } from "@/lib/content";

const CATEGORIES: (GalleryImage["category"] | "All")[] = [
  "All",
  "Education",
  "Outreach",
  "Community",
  "Healthcare",
  "Campaigns",
];

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (category === "All" ? images : images.filter((i) => i.category === category)),
    [category, images]
  );

  const active = activeIndex !== null ? filtered[activeIndex] : null;

  const close = () => setActiveIndex(null);
  const prev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const next = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length));

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`btn !py-2 !px-4 text-sm ${
              category === c ? "btn-primary" : "btn-outline"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
        {filtered.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setActiveIndex(i)}
            className="mb-4 block w-full break-inside-avoid text-left"
            aria-label={`Open image: ${img.label}`}
          >
            {img.src ? (
              <Photo
                src={img.src}
                alt={img.label}
                ratio={i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"}
                className="hover:opacity-90 transition-opacity"
              />
            ) : (
              <Visual
                seed={img.seed}
                label={img.label}
                ratio={i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"}
                className="hover:opacity-90 transition-opacity"
              />
            )}
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] bg-[#0D1311]/92 flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          onClick={close}
        >
          <button
            aria-label="Close"
            onClick={close}
            className="absolute top-6 right-6 text-white text-2xl h-10 w-10 flex items-center justify-center rounded-full hover:bg-white/10"
          >
            ✕
          </button>
          <button
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 md:left-8 text-white text-3xl h-12 w-12 flex items-center justify-center rounded-full hover:bg-white/10"
          >
            ←
          </button>
          <div className="max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            {active.src ? (
              <Photo src={active.src} alt={active.label} ratio="aspect-[4/3]" />
            ) : (
              <Visual seed={active.seed} label={active.label} ratio="aspect-[4/3]" />
            )}
            <p className="text-white/80 text-sm mt-4 text-center">{active.label}</p>
          </div>
          <button
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 md:right-8 text-white text-3xl h-12 w-12 flex items-center justify-center rounded-full hover:bg-white/10"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
