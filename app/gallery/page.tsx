import type { Metadata } from "next";
import { Section } from "@/components/Section";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos from Rescue The Girl Child Foundation's education programs, outreach activities, community events, healthcare programs and campaigns.",
};

export default function GalleryPage() {
  return (
    <Section className="pt-12">
      <div className="max-w-2xl mb-10">
        <p className="eyebrow mb-3">Moments</p>
        <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
          Gallery
        </h1>
        <p className="text-ink/70 leading-relaxed">
          Filter by category to explore our education programs, outreach
          activities, community events, healthcare programs and campaign
          photographs.
        </p>
      </div>
      <GalleryGrid images={gallery} />
    </Section>
  );
}
