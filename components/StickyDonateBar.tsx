"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/site-config";

export default function StickyDonateBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/donate")) return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-canvas/95 backdrop-blur border-t border-line/10">
      <div className="flex gap-2 p-3">
        <a
          href={whatsappLink("Hello, I'd like to speak with the team.")}
          target="_blank"
          className="btn btn-outline flex-1 !py-2.5 text-sm"
        >
          WhatsApp
        </a>
        <Link href="/donate" className="btn btn-primary flex-1 !py-2.5 text-sm">
          Donate Now
        </Link>
      </div>
    </div>
  );
}
