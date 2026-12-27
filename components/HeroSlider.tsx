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

// Keeps faces in frame when a photo is cropped
const POSITION = "center 40%";

type Variant = "glass" | "split";

function useSlides(count: number) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (count < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 6500);
    return () => clearInterval(t);
  }, [count]);
  return [index, setIndex] as const;
}

/** All slides stay mounted and cross-fade, so nothing flashes or reloads. */
function SlideImages({ slides, index }: { slides: string[]; index: number }) {
  return (
    <>
      {slides.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={COPY[i % COPY.length].alt}
          fill
          sizes="(max-width: 768px) 100vw, 1180px"
          quality={80}
          priority={i === 0}
          aria-hidden={i !== index}
          className={`object-cover transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          style={{ objectPosition: POSITION }}
        />
      ))}
    </>
  );
}

function Dots({
  slides,
  index,
  onSelect,
  tone,
}: {
  slides: string[];
  index: number;
  onSelect: (i: number) => void;
  tone: "light" | "ink";
}) {
  if (slides.length < 2) return null;
  const on = tone === "light" ? "bg-white" : "bg-ink";
  const off = tone === "light" ? "bg-white/50" : "bg-ink/25";
  return (
    <div className="flex gap-2" role="tablist" aria-label="Choose slide">
      {slides.map((src, i) => (
        <button
          key={src}
          aria-label={`Show slide ${i + 1}`}
          aria-selected={i === index}
          onClick={() => onSelect(i)}
          className={`h-2.5 rounded-full transition-all duration-300 hover:scale-125 active:scale-90 ${i === index ? `w-8 ${on}` : `w-2.5 ${off}`}`}
        />
      ))}
    </div>
  );
}

/* ---------- Design 1: full-bleed slider with a frosted-glass text card ---------- */
function GlassHero({ slides }: { slides: string[] }) {
  const [index, setIndex] = useSlides(slides.length);
  const copy = COPY[index % COPY.length];

  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] md:aspect-[16/9] max-h-[88vh]">
        <SlideImages slides={slides} index={index} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1311]/50 via-transparent to-[#0D1311]/10" />

        <div className="absolute inset-0 flex items-end">
          <div className="wrap relative w-full pb-6 sm:pb-8 md:pb-12">
            <div className="flex flex-col lg:flex-row lg:items-end gap-4 lg:gap-6">
              {/* Dark frosted glass keeps the text readable on any photo */}
              <div
                key={index}
                className="page-in max-w-xl rounded-2xl border border-white/20 bg-[#0D1311]/60 backdrop-blur-xl p-5 sm:p-6 md:p-8 shadow-2xl shadow-black/30"
              >
                <p className="eyebrow !text-[#F0CF8E] mb-3">{copy.eyebrow}</p>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium text-white mb-3 md:mb-4">
                  {copy.title}
                </h1>
                <p className="hidden sm:block text-white/85 leading-relaxed">{copy.text}</p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 lg:pb-2">
                <Link href="/programs" className="btn btn-primary">
                  Explore Our Programs
                </Link>
                {/* Phones and tablets: dots sit with the button */}
                <div className="lg:hidden rounded-full bg-black/30 backdrop-blur-sm px-3 py-2">
                  <Dots slides={slides} index={index} onSelect={setIndex} tone="light" />
                </div>
              </div>
            </div>

            {/* Desktop: dots at the bottom-right, in line with the content edge */}
            <div className="hidden lg:block absolute right-6 bottom-12 rounded-full bg-black/30 backdrop-blur-sm px-3.5 py-2.5">
              <Dots slides={slides} index={index} onSelect={setIndex} tone="light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Design 2: split — text on solid colour, slider on the other half ---------- */
function SplitHero({ slides }: { slides: string[] }) {
  const [index, setIndex] = useSlides(slides.length);
  const copy = COPY[index % COPY.length];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="bg-canvas">
      <div className="wrap py-6 md:py-14 grid md:grid-cols-2 gap-7 md:gap-14 items-center">
        <div className="order-2 md:order-1">
          <div key={index} className="page-in">
            <p className="eyebrow mb-4">{copy.eyebrow}</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-ink mb-5">
              {copy.title}
            </h1>
            <p className="text-ink/70 leading-relaxed max-w-md">{copy.text}</p>
          </div>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link href="/programs" className="btn btn-primary">
              Explore Our Programs
            </Link>
          </div>

          <div className="flex items-center gap-5 mt-8 text-xs tracking-widest text-ink/50">
            <span>
              {pad(index + 1)} / {pad(Math.max(slides.length, 1))}
            </span>
            <Dots slides={slides} index={index} onSelect={setIndex} tone="ink" />
          </div>
        </div>

        <div className="order-1 md:order-2 relative aspect-[4/3] rounded-3xl overflow-hidden bg-line/10 shadow-xl shadow-black/10">
          <SlideImages slides={slides} index={index} />
        </div>
      </div>
    </section>
  );
}

export default function HeroSlider({
  slides,
  variant = "glass",
}: {
  slides: string[];
  variant?: Variant;
}) {
  return variant === "split" ? <SplitHero slides={slides} /> : <GlassHero slides={slides} />;
}
