"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { IMAGES } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";

const ALL_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/stories", label: "Stories" },
  { href: "/events", label: "Campaigns" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const LINKS = ALL_LINKS.filter((l) => l.href !== "/events" || siteConfig.showCampaigns);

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

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="R-T-G-C-F home">
      <span className="inline-flex h-8 w-8 rounded-full bg-white items-center justify-center overflow-hidden ring-1 ring-line/10">
        <Image src={IMAGES.logo} alt="" width={32} height={32} className="h-7 w-7 object-contain" priority />
      </span>
      <span className="font-display text-[15px] font-semibold tracking-[0.18em] text-ink">R-T-G-C-F</span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  // The theme is applied before first paint by a script in layout.tsx; just sync state with it.
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = (href: string) =>
    `nav-link py-1 hover:text-accent ${pathname === href ? "text-accent" : "text-ink"}`;

  const toggle = (
    <button
      aria-label="Toggle day / night mode"
      onClick={toggleTheme}
      className="icon-btn h-9 w-9 rounded-full flex items-center justify-center text-ink hover:text-accent"
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-line/10">
      <div className="wrap h-[68px] flex items-center">
        {/* Desktop: logo at the left edge, links + theme switch centred, Donate at the right edge */}
        <div className="hidden lg:grid w-full grid-cols-[1fr_auto_1fr] items-center">
          <div className="justify-self-start">
            <Brand />
          </div>
          <nav className="flex items-center gap-5 xl:gap-7 text-[13.5px] font-medium tracking-wide" aria-label="Main">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={linkClass(l.href)}
                aria-current={pathname === l.href ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
            {toggle}
          </nav>
          <div className="justify-self-end">
            <Link href="/donate" className="btn btn-primary !py-2 !px-6 !text-[13px]">
              Donate
            </Link>
          </div>
        </div>

        {/* Mobile bar */}
        <div className="lg:hidden flex w-full items-center justify-between">
          <Brand />
          <div className="flex items-center gap-1">
            {toggle}
            <button
              className="icon-btn h-9 w-9 rounded-full flex items-center justify-center text-ink"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="text-xl">{open ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-line/10 bg-canvas max-h-[calc(100dvh-68px)] overflow-y-auto">
          <nav className="wrap py-4 flex flex-col text-ink font-medium text-center">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`py-3.5 border-b border-line/10 ${pathname === l.href ? "text-accent" : ""}`}
              >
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
