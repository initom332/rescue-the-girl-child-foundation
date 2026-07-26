"use client";

import { useEffect, useRef, useState } from "react";

export default function StatCounter({
  value,
  suffix = "",
  label,
  onDark = false,
}: {
  value: number;
  suffix?: string;
  label: string;
  onDark?: boolean;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.floor(progress * value));
            if (progress < 1) requestAnimationFrame(step);
            else setCount(value);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <p
        className={`font-display text-4xl md:text-5xl font-semibold ${
          onDark ? "text-canvas" : "text-ink"
        }`}
      >
        {count.toLocaleString()}
        {suffix}
      </p>
      <p className={`mt-2 text-sm font-semibold ${onDark ? "text-canvas/70" : "text-ink/60"}`}>
        {label}
      </p>
    </div>
  );
}
