import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { Section, SectionHeading } from "@/components/Section";
import Visual from "@/components/Visual";
import { WhatsAppCTA, EmailCTA } from "@/components/CTARow";
import { events, programs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Events & Campaigns",
  description:
    "See upcoming events, campaign highlights and community outreach activities from Rescue The Girl Child Foundation.",
};

export default function EventsPage() {
  // Campaigns are switched off for now: see showCampaigns in lib/site-config.ts
  if (!siteConfig.showCampaigns) notFound();

  const upcoming = events.filter((e) => e.type === "upcoming");
  const past = events.filter((e) => e.type === "past");

  return (
    <>
      <Section className="pt-12 pb-8">
        <div className="max-w-2xl">
          <p className="eyebrow mb-3">Get Involved</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
            Events & Campaigns
          </h1>
          <p className="text-ink/70 leading-relaxed">
            Join a distribution day, attend our annual gala, or follow a
            campaign from your phone. All enquiries are handled directly by
            our team — no online registration or ticket purchase required.
          </p>
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading eyebrow="Save The Date" title="Upcoming Events" />
        <div className="grid md:grid-cols-3 gap-6">
          {upcoming.map((e) => (
            <div key={e.slug} className="card overflow-hidden">
              <Visual seed={e.seed} label={e.title} ratio="aspect-[4/3]" className="rounded-none" />
              <div className="p-6">
                <p className="eyebrow mb-2">{e.date}</p>
                <h3 className="font-display text-lg font-semibold text-ink mb-2">
                  {e.title}
                </h3>
                <p className="text-sm text-ink/60 mb-2">{e.location}</p>
                <p className="text-sm text-ink/65 leading-relaxed mb-5">
                  {e.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  <WhatsAppCTA
                    message={`Hello, I'd like more information about "${e.title}".`}
                    label="Ask on WhatsApp"
                    className="!py-2 !px-4 text-sm"
                  />
                  <EmailCTA
                    subject={`Enquiry: ${e.title}`}
                    label="Email Us"
                    className="!py-2 !px-4 text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Our Reach"
          title="Community Outreach Activities"
          description="Beyond scheduled events, our teams run ongoing outreach across partner communities."
        />
        <div className="grid sm:grid-cols-2 gap-6">
          {programs.map((p) => (
            <div key={p.slug} className="card p-6">
              <h3 className="font-display text-lg font-medium text-ink mb-2">{p.name}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{p.summary}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading eyebrow="Highlights" title="Campaign Highlights" />
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card p-8">
            <p className="eyebrow mb-2">2025 Campaign</p>
            <h3 className="font-display text-xl font-semibold text-ink mb-3">
              #KeepHerInSchool
            </h3>
            <p className="text-ink/70 leading-relaxed">
              A six-month campaign that funded school fees for 480 girls at
              risk of dropping out during the academic year.
            </p>
          </div>
          <div className="card p-8">
            <p className="eyebrow mb-2">2024 Campaign</p>
            <h3 className="font-display text-xl font-semibold text-ink mb-3">
              Clean Water For Every School
            </h3>
            <p className="text-ink/70 leading-relaxed">
              Raised funds to build water and sanitation facilities in six
              additional partner schools.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Looking Back" title="Previous Events" />
        <div className="grid md:grid-cols-2 gap-6">
          {past.map((e) => (
            <div key={e.slug} className="card overflow-hidden flex flex-col sm:flex-row">
              <Visual
                seed={e.seed}
                label={e.title}
                ratio="aspect-[4/3]"
                className="rounded-none sm:w-52 sm:flex-shrink-0"
              />
              <div className="p-6">
                <p className="eyebrow mb-2">{e.date}</p>
                <h3 className="font-display text-lg font-semibold text-ink mb-2">
                  {e.title}
                </h3>
                <p className="text-sm text-ink/65 leading-relaxed">{e.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
