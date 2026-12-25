import Link from "next/link";
import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { siteConfig, whatsappLink, mailtoLink } from "@/lib/site-config";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/stories", label: "Stories" },
  { href: "/events", label: "Campaigns" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/donate", label: "Donate" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-canvas mt-20">
      <div className="wrap py-16 flex flex-col items-center text-center">
        <span className="inline-flex h-11 w-11 rounded-full bg-white items-center justify-center overflow-hidden">
          <Image src={IMAGES.logo} alt="" width={44} height={44} className="h-9 w-9 object-contain" />
        </span>
        <p className="font-display text-lg tracking-[0.18em] mt-4">R-T-G-C-F</p>
        <p className="text-sm text-canvas/60 mt-2 max-w-md leading-relaxed">
          Rescue The Girl Child Foundation — {siteConfig.tagline}
        </p>

        <nav className="flex flex-wrap justify-center gap-x-7 gap-y-3 mt-10 text-sm text-canvas/75">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-canvas transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-8 text-sm text-canvas/60">
          <a href={whatsappLink("Hello, I'd like to learn more about the Foundation.")} target="_blank" className="hover:text-canvas">
            WhatsApp
          </a>
          <a href={`tel:${siteConfig.phoneTel}`} className="hover:text-canvas">{siteConfig.phone}</a>
          <a href={mailtoLink("Hello")} className="hover:text-canvas">{siteConfig.email}</a>
          <a href={`https://www.google.com/maps/search/?api=1&query=${siteConfig.mapsQuery}`} target="_blank" className="hover:text-canvas">
            Google Maps
          </a>
        </div>

        <div className="flex gap-3 mt-8">
          {Object.entries(siteConfig.social).map(([key, url]) => (
            <a
              key={key}
              href={url}
              target="_blank"
              aria-label={key}
              className="h-9 w-9 rounded-full border border-canvas/25 flex items-center justify-center text-[11px] uppercase hover:bg-canvas/10"
            >
              {key.slice(0, 2)}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-canvas/10">
        <p className="wrap py-5 text-center text-xs text-canvas/50">
          © {new Date().getFullYear()} Rescue The Girl Child Foundation. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
