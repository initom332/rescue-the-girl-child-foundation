"use client";

import { useState } from "react";
import Photo from "./Photo";
import type { GalleryGroup } from "@/lib/gallery";

export default function GalleryGrid({ groups }: { groups: GalleryGroup[] }) {
  const [selected, setSelected] = useState<string>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = selected === "all" ? groups : groups.filter((g) => g.slug === selected);
  const flat = visible.flatMap((g) => g.images);
  const total = groups.reduce((n, g) => n + g.images.length, 0);
  const active = activeIndex !== null ? flat[activeIndex] : null;

  const close = () => setActiveIndex(null);
  const prev = () => setActiveIndex((i) => (i === null ? null : (i - 1 + flat.length) % flat.length));
  const next = () => setActiveIndex((i) => (i === null ? null : (i + 1) % flat.length));

  const choose = (slug: string) => {
    setSelected(slug);
    setActiveIndex(null);
  };

  let offset = 0;

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10">
        {[{ slug: "all", name: "All" }, ...groups].map((g) => (
          <button
            key={g.slug}
            onClick={() => choose(g.slug)}
            className={`btn !py-2 !px-4 text-sm ${selected === g.slug ? "btn-primary" : "btn-outline"}`}
          >
            {g.name}
          </button>
        ))}
      </div>

      {total === 0 && (
        <p className="text-ink/60 py-16 text-center">Photos will appear here soon.</p>
      )}

      {total > 0 &&
        visible.map((g) => {
          const start = offset;
          offset += g.images.length;
          return (
            <section key={g.slug} className="mb-14" aria-labelledby={`g-${g.slug}`}>
              <h2 id={`g-${g.slug}`} className="font-display text-xl md:text-2xl font-medium text-ink mb-5">
                {g.name}
              </h2>
              {g.images.length === 0 ? (
                <p className="text-sm text-ink/50">No photos in this program yet.</p>
              ) : (
                <div className="columns-2 md:columns-3 gap-4">
                  {g.images.map((img, i) => (
                    <button
                      key={img.id}
                      onClick={() => setActiveIndex(start + i)}
                      className="mb-4 block w-full break-inside-avoid text-left transition-transform duration-300 hover:-translate-y-1 active:scale-[0.98]"
                      aria-label={`Open image: ${img.label}`}
                    >
                      <Photo
                        src={img.src}
                        alt={img.label}
                        ratio={i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"}
                        className="hover:opacity-90 transition-opacity"
                      />
                    </button>
                  ))}
                </div>
              )}
            </section>
          );
        })}

      {active && (
        <div
          className="fixed inset-0 z-[100] bg-[#0D1311]/92 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={close}
        >
          <button
            aria-label="Close"
            onClick={close}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white text-2xl h-10 w-10 flex items-center justify-center rounded-full hover:bg-white/10"
          >
            ✕
          </button>
          {flat.length > 1 && (
            <button
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-2 md:left-8 text-white text-3xl h-12 w-12 flex items-center justify-center rounded-full hover:bg-white/10"
            >
              ←
            </button>
          )}
          <div className="max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <Photo src={active.src} alt={active.label} ratio="aspect-[4/3]" />
            <p className="text-white/80 text-sm mt-4 text-center">{active.label}</p>
            <p className="text-white/50 text-xs mt-1 text-center">{active.program}</p>
          </div>
          {flat.length > 1 && (
            <button
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-2 md:right-8 text-white text-3xl h-12 w-12 flex items-center justify-center rounded-full hover:bg-white/10"
            >
              →
            </button>
          )}
        </div>
      )}
    </div>
  );
}
