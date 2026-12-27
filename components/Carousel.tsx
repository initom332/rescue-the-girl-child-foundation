"use client";

import { useState } from "react";
import Visual from "./Visual";
import Photo from "./Photo";

export default function Carousel({
  items,
}: {
  items: { name: string; quote: string; program: string; seed: number; src?: string }[];
}) {
  const [index, setIndex] = useState(0);
  const item = items[index];

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div className="card card-flat p-8 md:p-10">
      <div className="grid md:grid-cols-[220px_1fr] gap-8 items-center">
        {item.src ? (
          <Photo src={item.src} alt={item.name} ratio="aspect-square" objectPosition="center 20%" />
        ) : (
          <Visual seed={item.seed} label={item.name} ratio="aspect-square" />
        )}
        <div>
          <p className="eyebrow mb-3">{item.program}</p>
          <p className="font-display text-2xl italic text-ink leading-snug mb-4">
            &ldquo;{item.quote}&rdquo;
          </p>
          <p className="text-sm font-semibold text-ink/60">— {item.name}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-8">
        <div className="flex gap-2">
          {items.map((it, i) => (
            <button
              key={it.name}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-8 bg-accent" : "w-2.5 bg-line/25"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={prev} aria-label="Previous" className="btn btn-outline !py-2 !px-4">
            ←
          </button>
          <button onClick={next} aria-label="Next" className="btn btn-outline !py-2 !px-4">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
