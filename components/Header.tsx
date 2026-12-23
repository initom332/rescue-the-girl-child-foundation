"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { programs } from "@/lib/content";

const LINKS_BEFORE = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
];
const LINKS_AFTER = [
  { href: "/impact", label: "Impact" },
  { href: "/stories", label: "Stories" },
  { href: "/events", label: "Campaigns" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const show = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setMenuOpen(false), 140);
  };

  const linkClass = (href: string) =>
    `relative py-1 transition-colors hover:text-accent ${
      pathname === href ? "text-accent" : "text-ink"
    }`;

  const toggle = (
    <button
      aria-label="Toggle day / night mode"
      onClick={() => setDark((d) => !d)}
      className="h-9 w-9 rounded-full flex items-center justify-center text-ink hover:text-accent transition-colors"
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-line/10">
      <div className="wrap h-[68px] flex items-center justify-center">
        {/* Desktop: one centered line */}
        <div className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 text-[13.5px] font-medium tracking-wide">
          <Link href="/" className="flex items-center gap-2 mr-3" aria-label="R-T-G-C-F home">
            <span className="inline-flex h-8 w-8 rounded-full bg-white items-center justify-center overflow-hidden ring-1 ring-line/10">
              <Image src="/images/logo.png" alt="" width={32} height={32} className="h-7 w-7 object-contain" />
            </span>
            <span className="font-display text-[15px] font-semibold tracking-[0.18em] text-ink">
              R-T-G-C-F
            </span>
          </Link>

          {LINKS_BEFORE.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}

          <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
            <Link
              href="/programs"
              className={`${linkClass("/programs")} inline-flex items-center gap-1`}
              aria-haspopup="true"
              aria-expanded={menuOpen}
              onFocus={show}
            >
              Programs
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${menuOpen ? "rotate-180" : ""}`} aria-hidden="true">
                <path d="M2 3.5 5 6.5 8 3.5" />
              </svg>
            </Link>
          </div>

          {LINKS_AFTER.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}

          <Link href="/donate" className="btn btn-primary !py-2 !px-5 !text-[13px]">
            Donate
          </Link>
          {toggle}
        </div>

        {/* Mobile bar */}
        <div className="lg:hidden flex w-full items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="R-T-G-C-F home">
            <span className="inline-flex h-8 w-8 rounded-full bg-white items-center justify-center overflow-hidden ring-1 ring-line/10">
              <Image src="/images/logo.png" alt="" width={32} height={32} className="h-7 w-7 object-contain" />
            </span>
            <span className="font-display text-[15px] font-semibold tracking-[0.18em] text-ink">R-T-G-C-F</span>
          </Link>
          <div className="flex items-center gap-1">
            {toggle}
            <button
              className="h-9 w-9 flex items-center justify-center text-ink"
              aria-label="Open menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="text-xl">{open ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Programs dropdown: four image cards */}
      {menuOpen && (
        <div
          className="hidden lg:block absolute left-0 right-0 top-full"
          onMouseEnter={show}
          onMouseLeave={hide}
        >
          <div className="wrap">
            <div className="mx-auto max-w-[980px] rounded-2xl bg-surface border border-line/10 shadow-xl p-4 grid grid-cols-4 gap-4">
              {programs.map((p) => (
                <Link
                  key={p.slug}
                  href={`/programs#${p.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="group block rounded-xl overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                      src={p.src}
                      alt={p.name}
                      fill
                      sizes="230px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: "center 25%" }}
                    />
                  </div>
                  <p className="mt-3 px-1 pb-1 font-display text-[15px] font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
                    {p.name}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-line/10 bg-canvas max-h-[80vh] overflow-y-auto">
          <nav className="wrap py-4 flex flex-col text-ink font-semibold text-center">
            {LINKS_BEFORE.map((l) => (
              <Link key={l.href} href={l.href} className="py-3 border-b border-line/10">
                {l.label}
              </Link>
            ))}
            <button
              className="py-3 border-b border-line/10"
              onClick={() => setMobileProgramsOpen((o) => !o)}
              aria-expanded={mobileProgramsOpen}
            >
              Programs {mobileProgramsOpen ? "−" : "+"}
            </button>
            {mobileProgramsOpen && (
              <div className="grid grid-cols-2 gap-3 py-4 border-b border-line/10">
                {programs.map((p) => (
                  <Link key={p.slug} href={`/programs#${p.slug}`} className="text-left">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                      <Image src={p.src} alt={p.name} fill sizes="45vw" className="object-cover" style={{ objectPosition: "center 25%" }} />
                    </div>
                    <p className="mt-2 text-[13px] leading-snug font-display">{p.name}</p>
                  </Link>
                ))}
              </div>
            )}
            {LINKS_AFTER.map((l) => (
              <Link key={l.href} href={l.href} className="py-3 border-b border-line/10">
                {l.label}
              </Link>
            ))}
            <Link href="/donate" className="btn btn-primary mt-5">
              Donate
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
