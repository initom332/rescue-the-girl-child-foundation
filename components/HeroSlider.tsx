"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Text for each slide, in the same order as the files in
// public/images/backgrounds/hero/. With more photos than entries, it cycles.
const COPY = [
  {
    alt: "A community leader standing among girls seated together at an outdoor gathering",
    eyebrow: "Every Girl Rising",
    title: "She isn't just surviving. She's soaring.",
    text: "Protection, education and community support give every girl room to grow into who she's meant to be.",
  },
  {
    alt: "Girls seated together on benches at an outdoor community session",
    eyebrow: "Girls Together",
    title: "Every girl deserves a circle that believes in her.",
    text: "We bring girls and families together so no child has to face her challenges alone.",
  },
  {
    alt: "Girls in white t-shirts sitting side by side, holding balloons, at a community session",
    eyebrow: "Self Belief",
    title: "When a girl believes in herself, everything changes.",
    text: "Educational support and community sessions help girls see their own worth and their own future.",
  },
  {
    alt: "Girls listening attentively at a community session",
    eyebrow: "A Future She Chooses",
    title: "Give her the tools. She'll build the future.",
    text: "Food, clean water, school fees and scholarships today become independence and opportunity tomorrow.",
  },
  {
    alt: "Girls gathered together under a tree at a community event",
    eyebrow: "Stronger Together",
    title: "No girl rises alone. We rise with her community.",
    text: "Families, leaders and volunteers stand behind every girl we support.",
  },
];

// Keeps faces in frame when the wide hero crops a photo
const POSITION = "center 40%";

export default function HeroSlider({ slides }: { slides: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [slides.length]);

  const copy = COPY[index % COPY.length];

  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] md:aspect-[16/9] max-h-[88vh]">
        {/* All slides stay mounted and cross-fade, so nothing flashes or reloads on change */}
        {slides.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={COPY[i % COPY.length].alt}
            fill
            sizes="100vw"
            quality={80}
            priority={i === 0}
            aria-hidden={i !== index}
            className={`object-cover transition-opacity duration-1000 ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ objectPosition: POSITION }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1311]/85 via-[#0D1311]/20 to-transparent" />

        <div className="absolute inset-0 flex items-end">
          <div className="wrap pb-14 md:pb-20">
            <p className="eyebrow text-accent2 mb-3">{copy.eyebrow}</p>
            <h1 className="text-3xl md:text-5xl font-medium text-white max-w-xl mb-4">
              {copy.title}
            </h1>
            <p className="text-white/85 max-w-lg mb-7">{copy.text}</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/donate" className="btn btn-primary">
                Donate Now
              </Link>
              <Link href="/programs" className="btn btn-light">
                Explore Our Programs
              </Link>
            </div>
          </div>
        </div>

        {slides.length > 1 && (
          <div className="absolute bottom-5 right-5 sm:right-6 flex gap-2 z-10">
            {slides.map((src, i) => (
              <button
                key={src}
                aria-label={`Show slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-white" : "w-2.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
