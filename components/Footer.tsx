import Link from "next/link";
import Image from "next/image";
import { siteConfig, whatsappLink, mailtoLink } from "@/lib/site-config";

const QUICK_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Our Programs" },
  { href: "/impact", label: "Our Impact" },
  { href: "/stories", label: "Success Stories" },
  { href: "/events", label: "Events & Campaigns" },
  { href: "/gallery", label: "Gallery" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-canvas mt-20">
      <div className="wrap py-16 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-flex h-9 w-9 rounded-full bg-white items-center justify-center overflow-hidden shrink-0">
              <Image src="/images/logo.png" alt="" width={36} height={36} className="h-8 w-8 object-contain" />
            </span>
            <p className="font-display text-xl font-semibold">
              Rescue The Girl Child Foundation
            </p>
          </div>
          <p className="text-sm text-canvas/70 leading-relaxed">
            Save Her Today. Empower Her for Tomorrow. We protect, educate and
            equip vulnerable girls to build lives of dignity and choice.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-4 text-accent2">Quick Links</p>
          <ul className="space-y-2 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-canvas/80 hover:text-canvas">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-accent2">Contact</p>
          <ul className="space-y-2 text-sm text-canvas/80">
            <li>{siteConfig.address}</li>
            <li>
              <a href={`tel:${siteConfig.phone}`} className="hover:text-canvas">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={mailtoLink("Hello")} className="hover:text-canvas">
                {siteConfig.email}
              </a>
            </li>
          </ul>
          <a
            href={whatsappLink("Hello, I'd like to learn more about Rescue The Girl Child Foundation.")}
            target="_blank"
            className="btn btn-light mt-4 !py-2 !px-4 text-sm"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div>
          <p className="eyebrow mb-4 text-accent2">Follow Us</p>
          <div className="flex gap-3 mb-6">
            {Object.entries(siteConfig.social).map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                aria-label={key}
                className="h-10 w-10 rounded-full border border-canvas/30 flex items-center justify-center text-xs uppercase hover:bg-canvas/10"
              >
                {key.slice(0, 2)}
              </a>
            ))}
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${siteConfig.mapsQuery}`}
            target="_blank"
            className="text-sm underline text-canvas/80 hover:text-canvas"
          >
            Find us on Google Maps
          </a>
        </div>
      </div>

      <div className="border-t border-canvas/15">
        <div className="wrap py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-canvas/60">
          <p>
            © {new Date().getFullYear()} Rescue The Girl Child Foundation. All
            rights reserved.
          </p>
          <p>Every girl deserves a chance to rise.</p>
        </div>
      </div>
    </footer>
  );
}
