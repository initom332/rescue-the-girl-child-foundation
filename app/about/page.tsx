import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/Section";
import Photo from "@/components/Photo";
import Tabs from "@/components/Tabs";
import Timeline from "@/components/Timeline";
import { BigCTASection, WhatsAppCTA } from "@/components/CTARow";
import { IMAGES } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Rescue The Girl Child Foundation's story, mission, vision and the values that guide our work protecting and empowering girls.",
};

const values = [
  { title: "Dignity", text: "Every girl is treated with respect, never as a statistic." },
  { title: "Integrity", text: "We are transparent with our donors, partners and the communities we serve." },
  { title: "Courage", text: "We intervene in difficult situations others avoid." },
  { title: "Community", text: "Lasting change happens with families and communities, not around them." },
  { title: "Excellence", text: "We hold our programs to measurable, honest standards of impact." },
];

const timeline = [
  { year: "2016", title: "A conversation that started it all", text: "Our founder met three girls pulled from school to be married. The Foundation was registered later that year." },
  { year: "2018", title: "First education program launched", text: "120 girls received tuition support and school supplies in our pilot community." },
  { year: "2020", title: "Disaster Relief response launched", text: "We formed our first emergency response team, delivering shelter, food and child-protection support when crisis strikes." },
  { year: "2022", title: "Clean Water & Sanitation expands", text: "New water points and private sanitation facilities reached more partner schools and villages." },
  { year: "2025", title: "58 communities and counting", text: "Our programs now operate across 58 communities, supporting thousands of girls each year." },
];

const highlights = [
  { label: "Registered non-profit", value: "Since 2016" },
  { label: "Programs delivered", value: "4 core programs" },
  { label: "Communities reached", value: "58" },
  { label: "Local staff & volunteers", value: "140+" },
];

export default function AboutPage() {
  return (
    <>
      <Section className="pt-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow mb-3">Our Story</p>
            <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
              We started with three girls. We haven't stopped since.
            </h1>
            <p className="text-ink/70 leading-relaxed mb-4">
              Rescue The Girl Child Foundation was born from a single visit to
              a rural community, where our founder met three girls being
              withdrawn from school for early marriage. What began as an
              effort to keep those three girls in class has grown into a
              foundation supporting thousands.
            </p>
            <p className="text-ink/70 leading-relaxed">
              Today we run four focused programs — food and medical
              supplies, clean water and sanitation, educational support and
              scholarships, and disaster relief — because a girl's wellbeing
              cannot be addressed in isolation.
            </p>
          </div>
          <Photo
            src={IMAGES.aboutStory}
            alt="A young girl plays freely in the sunshine, blowing bubbles"
            objectPosition="center 30%"
          />
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card p-8">
            <p className="eyebrow mb-3">Mission</p>
            <h2 className="font-display text-2xl font-semibold text-ink mb-4">
              To rescue, educate and empower vulnerable girls.
            </h2>
            <p className="text-ink/70 leading-relaxed">
              We exist to protect girls from the barriers that steal their
              childhood — poverty, early marriage, abuse and lack of access —
              and to equip them with education, health and opportunity.
            </p>
          </div>
          <div className="card p-8">
            <p className="eyebrow mb-3">Vision</p>
            <h2 className="font-display text-2xl font-semibold text-ink mb-4">
              A world where every girl chooses her own future.
            </h2>
            <p className="text-ink/70 leading-relaxed">
              We envision communities where no girl is married before she is
              ready, where every girl finishes school, and where being born
              a girl is never a barrier to opportunity.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-3xl mx-auto">
          <div className="card card-flat p-8 md:p-12">
            <p className="eyebrow mb-3">Founder's Message</p>
            <h2 className="text-2xl md:text-3xl font-medium text-ink mb-6">
              "Every girl I've met has the same spark. What differs is opportunity."
            </h2>
            <p className="text-ink/70 leading-relaxed mb-4">
              When I started this work, I believed one community could
              change. Nearly a decade later, I've watched girls who were once
              statistics become nurses, teachers, business owners and
              mentors to the next generation.
            </p>
            <p className="text-ink/70 leading-relaxed">
              This Foundation exists because of the people who believe, as I
              do, that a girl given the chance will not just survive — she
              will lead. Thank you for being part of that belief.
            </p>

            <div className="mt-8 pt-6 border-t border-line/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="font-display text-xl text-ink">Sarah Francis</p>
                <p className="text-sm text-ink/60">Founder, Rescue The Girl Child Foundation</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${siteConfig.phoneTel}`} className="btn btn-outline !py-2.5 !px-5 text-sm">
                  Mobile: {siteConfig.phone}
                </a>
                <WhatsAppCTA
                  message="Hello Sarah, I'd like to speak with you about the Foundation."
                  label="WhatsApp"
                  className="!py-2.5 !px-5 text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="What Guides Us" title="Core Values" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {values.map((v) => (
            <div key={v.title} className="card p-6">
              <h3 className="font-display text-lg font-semibold text-ink mb-2">
                {v.title}
              </h3>
              <p className="text-sm text-ink/65 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Our Why"
          title="Why Rescue The Girl Child Foundation Exists"
        />
        <Tabs
          tabs={[
            {
              label: "The Problem",
              content: (
                <p className="text-ink/70 leading-relaxed max-w-2xl">
                  In the communities we serve, girls are disproportionately
                  pulled from school during economic hardship, married before
                  the age of 18, and given less access to healthcare than
                  their brothers. These patterns repeat generation after
                  generation without intervention.
                </p>
              ),
            },
            {
              label: "Our Approach",
              content: (
                <p className="text-ink/70 leading-relaxed max-w-2xl">
                  We combine direct support (tuition, healthcare, shelter)
                  with community engagement — working with parents, local
                  leaders and schools to shift the conditions that put girls
                  at risk in the first place.
                </p>
              ),
            },
            {
              label: "The Outcome",
              content: (
                <p className="text-ink/70 leading-relaxed max-w-2xl">
                  Girls who complete our programs stay in school longer,
                  marry later by choice, and are significantly more likely to
                  achieve financial independence — breaking a cycle that
                  otherwise repeats for their own daughters.
                </p>
              ),
            },
          ]}
        />
      </Section>

      <Section className="bg-surface">
        <SectionHeading eyebrow="Our Journey" title="Foundation Timeline" />
        <Timeline items={timeline} />
      </Section>

      <Section>
        <SectionHeading eyebrow="At A Glance" title="Organization Highlights" center />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {highlights.map((h) => (
            <div key={h.label} className="text-center">
              <p className="font-display text-3xl font-semibold text-ink">
                {h.value}
              </p>
              <p className="mt-2 text-sm text-ink/60">{h.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <BigCTASection />
    </>
  );
}
