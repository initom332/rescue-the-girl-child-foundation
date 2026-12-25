import type { Metadata } from "next";
import { Section } from "@/components/Section";
import GalleryGrid from "@/components/GalleryGrid";
import { getGalleryGroups } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos from Rescue The Girl Child Foundation's programs: food and medical supplies, clean water and sanitation, educational support and scholarships, and disaster relief.",
};

export default function GalleryPage() {
  const groups = getGalleryGroups();
  return (
    <Section className="pt-12">
      <div className="max-w-2xl mb-10">
        <p className="eyebrow mb-3">Moments</p>
        <h1 className="text-3xl md:text-4xl font-medium text-ink mb-5">Gallery</h1>
        <p className="text-ink/70 leading-relaxed">
          Photos from our work, sorted by program. Choose a program to see only
          its photos.
        </p>
      </div>
      <GalleryGrid groups={groups} />
    </Section>
  );
}
