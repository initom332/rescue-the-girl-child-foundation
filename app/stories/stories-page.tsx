import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/Section";
import Visual from "@/components/Visual";
import Photo from "@/components/Photo";
import Carousel from "@/components/Carousel";
import { BigCTASection } from "@/components/CTARow";
import { stories } from "@/lib/content";
import { findImage } from "@/lib/imageExists";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Read real stories of girls, families and communities transformed through Rescue The Girl Child Foundation's programs.",
};

const communityProjects = [
  {
    title: "Bassa Community Water Point",
    text: "A joint effort with local leaders brought clean water and private sanitation to Ijesa Girls' School, cutting monthly absenteeism in half.",
    seed: 1,
    // photo: public/images/cards/projects/water-point.jpg (any common extension works)
    images: ["/images/cards/projects/water-point", "/images/cards/stories/community-well"],
  },
  {
    title: "Mentor Circles Network",
    text: "17 women volunteers now mentor girls across 8 communities, meeting weekly to track progress and offer guidance.",
    seed: 4,
    // photo: public/images/cards/projects/mentor-circles.jpg
    images: ["/images/cards/projects/mentor-circles"],
  },
];

export default function StoriesPage() {
  return (
    <>
      <Section className="pt-12 pb-8">
        <div className="max-w-2xl">
          <p className="eyebrow mb-3">Real Stories, Real Girls</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
            Success Stories
          </h1>
          <p className="text-ink/70 leading-relaxed">
            Every number in our impact report represents a girl with a name
            and a story. Here are a few of them, shared with their
            permission.
          </p>
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading eyebrow="Testimonials" title="In Their Own Words" />
        <Carousel items={stories} />
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Beneficiary Stories"
          title="Educational Support Stories"
          description="How educational support and scholarships are changing the trajectory of girls' lives."
        />
        <div className="grid md:grid-cols-2 gap-8">
          {stories
            .filter((s) => s.program === "Educational Support & Scholarships")
            .map((s) => (
              <div key={s.slug} className="card overflow-hidden flex flex-col sm:flex-row">
                {s.src ? (
                  <Photo
                    src={s.src}
                    alt={s.name}
                    ratio="aspect-[4/3]"
                    className="rounded-none sm:w-52 sm:flex-shrink-0"
                    objectPosition="center 20%"
                  />
                ) : (
                  <Visual
                    seed={s.seed}
                    label={s.name}
                    ratio="aspect-[4/3]"
                    className="rounded-none sm:w-52 sm:flex-shrink-0"
                  />
                )}
                <div className="p-6">
                  <p className="eyebrow mb-2">{s.program}</p>
                  <h3 className="font-display text-lg font-semibold text-ink mb-2">
                    {s.name}
                  </h3>
                  <p className="text-sm text-ink/65 leading-relaxed">{s.summary}</p>
                </div>
              </div>
            ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading
          eyebrow="Program Highlights"
          title="Community Projects"
          description="Impact reaches beyond individual girls — into the communities that surround them."
        />
        <div className="grid md:grid-cols-2 gap-8">
          {communityProjects.map((p) => {
            const photo = findImage(...p.images);
            return (
            <div key={p.title} className="card overflow-hidden">
              {photo ? (
                <Photo src={photo} alt={p.title} ratio="aspect-[16/9]" className="rounded-none" />
              ) : (
                <Visual seed={p.seed} label={p.title} ratio="aspect-[16/9]" className="rounded-none" />
              )}
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-ink mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-ink/65 leading-relaxed">{p.text}</p>
              </div>
            </div>
            );
          })}
        </div>
      </Section>

      <BigCTASection />
    </>
  );
}
