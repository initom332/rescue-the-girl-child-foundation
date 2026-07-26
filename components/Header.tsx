"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Our Programs" },
  { href: "/impact", label: "Our Impact" },
  { href: "/stories", label: "Success Stories" },
  { href: "/events", label: "Events & Campaigns" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  // Default to the visitor's system preference on first load.
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="sticky top-0 z-50 bg-canvas/90 backdrop-blur-sm border-b border-line/10">
      <div className="wrap flex items-center justify-between h-[76px]">
        <Link href="/" className="font-display text-xl font-semibold text-ink flex items-center gap-2.5">
          <span className="inline-flex h-10 w-10 rounded-full bg-white items-center justify-center overflow-hidden shrink-0 ring-1 ring-line/10">
            <Image src="/images/logo.png" alt="Rescue The Girl Child Foundation logo" width={40} height={40} className="h-9 w-9 object-contain" />
          </span>
          Rescue The Girl Child
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-ink">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors hover:text-accent ${
                pathname === item.href ? "text-accent" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            aria-label="Toggle day / night mode"
            onClick={() => setDark((d) => !d)}
            className="h-10 w-10 rounded-full border border-line/25 flex items-center justify-center text-ink hover:bg-accent2/15 transition"
          >
            {dark ? "☀️" : "🌙"}
          </button>
          <Link href="/donate" className="btn btn-primary">
            Donate Now
          </Link>
        </div>

        <button
          className="lg:hidden h-10 w-10 flex items-center justify-center text-ink"
          aria-label="Open menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="text-2xl">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line/10 bg-canvas">
          <nav className="wrap py-4 flex flex-col gap-1 text-ink font-semibold">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2.5 border-b border-line/10 last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex gap-3 mt-4">
              <Link href="/donate" className="btn btn-primary flex-1">
                Donate Now
              </Link>
              <button
                aria-label="Toggle day / night mode"
                onClick={() => setDark((d) => !d)}
                className="h-11 w-11 rounded-full border border-line/25 flex items-center justify-center"
              >
                {dark ? "☀️" : "🌙"}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
