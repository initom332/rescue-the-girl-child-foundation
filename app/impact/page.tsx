import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/Section";
import StatCounter from "@/components/StatCounter";
import Timeline from "@/components/Timeline";
import BarChart from "@/components/BarChart";
import Photo from "@/components/Photo";
import { BigCTASection } from "@/components/CTARow";
import { getGalleryPreview } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "See the measurable impact of Rescue The Girl Child Foundation — girls supported, communities reached, and program milestones over the years.",
};

const milestones = [
  { year: "2018", title: "120 girls, one community", text: "Our pilot education program launched in a single community, laying the foundation for everything to come." },
  { year: "2020", title: "Disaster Relief team formed", text: "Our first emergency response delivered shelter, food and protection support to displaced families." },
  { year: "2022", title: "10 communities reached", text: "Programs expanded into nine additional communities, tripling the number of girls supported annually." },
  { year: "2024", title: "3,000+ girls in school", text: "Cumulative enrollment support crossed 3,000 girls kept in or returned to school." },
  { year: "2026", title: "58 communities and growing", text: "Our programs now operate across 58 communities in three regions." },
];

const programReach = [
  { label: "Food & Medical Supplies", value: 5000 },
  { label: "Clean Water & Sanitation", value: 2200 },
  { label: "Educational Support & Scholarships", value: 3200 },
  { label: "Disaster Relief", value: 1200 },
];

export default function ImpactPage() {
  const galleryPhotos = getGalleryPreview(8);
  return (
    <>
      <Section className="pt-12 pb-8">
        <div className="max-w-2xl">
          <p className="eyebrow mb-3">Measured, Not Assumed</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
            Our Impact
          </h1>
          <p className="text-ink/70 leading-relaxed">
            We track outcomes, not just activity. Here is what your support
            has made possible.
          </p>
        </div>
      </Section>

      <Section className="bg-ink text-canvas">
        <SectionHeading eyebrow="Since 2016" title="Girls Supported & Communities Reached" onDark />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter value={3200} suffix="+" label="Girls In School" onDark />
          <StatCounter value={640} label="Girls In Safe Care" onDark />
          <StatCounter value={58} label="Communities Reached" onDark />
          <StatCounter value={140} suffix="+" label="Staff & Volunteers" onDark />
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading
          eyebrow="Success Metrics"
          title="Girls Reached By Program"
          description="Cumulative number of girls and families supported across each program area since inception."
        />
        <div className="max-w-3xl">
          <BarChart data={programReach} suffix="+" />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How Far We've Come" title="Foundation Milestones" />
        <Timeline items={milestones} />
      </Section>

      {galleryPhotos.length > 0 && (
        <Section className="bg-surface">
          <SectionHeading eyebrow="In Pictures" title="Photo Gallery" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryPhotos.map((img) => (
              <Photo key={img.id} src={img.src} alt={img.label} ratio="aspect-square" />
            ))}
          </div>
        </Section>
      )}

      <BigCTASection />
    </>
  );
}
