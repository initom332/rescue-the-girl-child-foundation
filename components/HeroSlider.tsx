"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Photo from "./Photo";
import { IMAGES } from "@/lib/images";

const SLIDES = [
  {
    src: IMAGES.hero[0],
    label: "Girls run and celebrate together outdoors, arms raised",
    eyebrow: "Every Girl Rising",
    title: "She isn't just surviving. She's soaring.",
    text: "Protection, education and community support give every girl room to grow into who she's meant to be.",
    position: "center 25%",
  },
  {
    src: IMAGES.hero[1],
    label: "A young girl blows bubbles in the sunshine as another child laughs beside her",
    eyebrow: "Childhood, Protected",
    title: "Every girl deserves room to simply be a child.",
    text: "We keep vulnerable girls safe, in school, and free to enjoy the childhood every child deserves.",
    position: "center 20%",
  },
  {
    src: IMAGES.hero[2],
    label: "A girl blows bubbles beneath the trees in a quiet garden",
    eyebrow: "A Future She Chooses",
    title: "Give her the childhood. She'll build the future.",
    text: "Education, healthcare and mentorship today become independence and opportunity tomorrow.",
    position: "center 15%",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  const slide = SLIDES[index];

  return (
    <section className="relative overflow-hidden">
      <div className="relative">
        <Photo
          src={slide.src}
          alt={slide.label}
          ratio="aspect-[4/5] sm:aspect-[16/10] md:aspect-[21/9]"
          className="rounded-none"
          objectPosition={slide.position}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1311]/85 via-[#0D1311]/15 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="wrap pb-14 md:pb-20">
            <p className="eyebrow text-accent2 mb-3">{slide.eyebrow}</p>
            <h1 className="text-3xl md:text-5xl font-semibold text-white max-w-xl mb-4">
              {slide.title}
            </h1>
            <p className="text-canvas/85 max-w-lg mb-7">{slide.text}</p>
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
      </div>

      <div className="absolute bottom-5 right-6 flex gap-2 z-10">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-8 bg-white" : "w-2.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
