import Link from "next/link";
import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { siteConfig, whatsappLink, mailtoLink } from "@/lib/site-config";

const ALL_LINKS = [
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

const LINKS = ALL_LINKS.filter((l) => l.href !== "/events" || siteConfig.showCampaigns);

export default function Footer() {
  return (
    <footer className="bg-ink text-canvas mt-20">
      <div className="wrap py-14 md:py-16 grid gap-12 md:grid-cols-3 md:gap-10">
        {/* 1. Navigation */}
        <nav aria-label="Footer">
          <p className="eyebrow !text-canvas/60 mb-5">Navigation</p>
          <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-3 text-sm">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="foot-link text-canvas/75 hover:text-canvas">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 2. Contact details */}
        <div>
          <p className="eyebrow !text-canvas/60 mb-5">Contact</p>
          <ul className="space-y-3 text-sm text-canvas/75">
            <li className="leading-relaxed">{siteConfig.address}</li>
            <li>
              <a href={`tel:${siteConfig.phoneTel}`} className="foot-link hover:text-canvas">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={mailtoLink("Hello")} className="foot-link hover:text-canvas break-all">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Hello, I'd like to learn more about the Foundation.")}
                target="_blank"
                className="foot-link hover:text-canvas"
              >
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${siteConfig.mapsQuery}`}
                target="_blank"
                className="foot-link hover:text-canvas"
              >
                View on Google Maps
              </a>
            </li>
          </ul>
          <div className="flex gap-3 mt-6">
            {Object.entries(siteConfig.social).map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                aria-label={key}
                className="icon-btn h-9 w-9 rounded-full border border-canvas/25 flex items-center justify-center text-[11px] uppercase hover:border-canvas/60"
              >
                {key.slice(0, 2)}
              </a>
            ))}
          </div>
        </div>

        {/* 3. Logo and tagline */}
        <div>
          <p className="eyebrow !text-canvas/60 mb-5">About</p>
          <Link href="/" className="inline-flex items-center gap-3" aria-label="R-T-G-C-F home">
            <span className="inline-flex h-12 w-12 rounded-full bg-white items-center justify-center overflow-hidden shrink-0">
              <Image src={IMAGES.logo} alt="" width={48} height={48} className="h-10 w-10 object-contain" />
            </span>
            <span className="font-display text-xl tracking-[0.18em]">R-T-G-C-F</span>
          </Link>
          <p className="font-display text-lg leading-snug mt-5 max-w-xs">{siteConfig.tagline}</p>
          <p className="text-sm text-canvas/60 mt-3 max-w-xs leading-relaxed">
            Rescue The Girl Child Foundation protects, feeds, educates and empowers vulnerable girls.
          </p>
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
