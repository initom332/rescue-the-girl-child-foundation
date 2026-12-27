import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import { Section, SectionHeading } from "@/components/Section";
import Visual from "@/components/Visual";
import Photo from "@/components/Photo";
import StatCounter from "@/components/StatCounter";
import { DonateCTA, ContactCTA, BigCTASection } from "@/components/CTARow";
import { programs, stories, events } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { getGalleryPreview } from "@/lib/gallery";
import { getHeroSlides } from "@/lib/hero";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const featuredPrograms = programs.slice(0, 4);
  const featuredStories = stories.slice(0, 3);
  const upcomingEvents = siteConfig.showCampaigns
    ? events.filter((e) => e.type === "upcoming").slice(0, 3)
    : [];
  const previewGallery = getGalleryPreview(6);

  return (
    <>
      <HeroSlider slides={getHeroSlides()} variant={siteConfig.heroStyle} />

      {/* Introduction */}
      <Section>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow mb-3">Who We Are</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
              Protecting girlhood. Building futures.
            </h2>
            <p className="text-ink/70 leading-relaxed mb-4">
              Rescue The Girl Child Foundation exists because too many girls
              are pulled out of school, married too young, or left without
              healthcare and protection simply because of their gender. We
              work directly with families and communities to change that story.
            </p>
            <p className="text-ink/70 leading-relaxed mb-8">
              Since our founding, we've supported thousands of girls through
              food and medical supplies, clean water and sanitation, educational
              support and disaster relief — giving them the tools to choose
              their own future.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="btn btn-primary">
                Our Story
              </Link>
            </div>
          </div>
          <Photo
            src={IMAGES.homeIntro}
            alt="Two children from a partner community, hand in hand"
            objectPosition="center 15%"
          />
        </div>
      </Section>

      {/* Featured Programs */}
      <Section className="bg-surface">
        <SectionHeading
          eyebrow="What We Do"
          title="Featured Programs"
          description="Four focused programs work together to protect and empower every girl in our care."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPrograms.map((p) => (
            <Link
              key={p.slug}
              href={`/programs#${p.slug}`}
              className="card overflow-hidden group"
            >
              <Photo src={p.src} alt={p.name} ratio="aspect-[4/3]" className="rounded-none" objectPosition="center 25%" />
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-ink mb-2 group-hover:text-accent transition-colors">
                  {p.name}
                </h3>
                <p className="text-sm text-ink/65 leading-relaxed">{p.summary}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/programs" className="btn btn-primary">
            View All Programs
          </Link>
        </div>
      </Section>

      {/* Impact Statistics */}
      <Section className="bg-ink text-canvas">
        <SectionHeading
          eyebrow="Our Impact"
          title="Numbers that represent real girls, real futures"
          onDark
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter value={3200} suffix="+" label="Girls In School" onDark />
          <StatCounter value={640} label="Girls In Safe Care" onDark />
          <StatCounter value={610} label="Micro-Businesses Launched" onDark />
          <StatCounter value={58} label="Communities Reached" onDark />
        </div>
      </Section>

      {/* Featured Success Stories */}
      <Section>
        <SectionHeading
          eyebrow="Real Stories"
          title="Featured Success Stories"
          description="Behind every statistic is a girl with a name, a story and a future she's now building."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {featuredStories.map((s) => (
            <div key={s.slug} className="card card-outline overflow-hidden">
              {s.src ? (
                <Photo src={s.src} alt={s.name} ratio="aspect-[4/3]" className="rounded-none" objectPosition="center 20%" />
              ) : (
                <Visual seed={s.seed} label={s.name} ratio="aspect-[4/3]" className="rounded-none" />
              )}
              <div className="p-6">
                <p className="eyebrow mb-2">{s.program}</p>
                <p className="font-display text-lg italic text-ink mb-3">
                  &ldquo;{s.quote}&rdquo;
                </p>
                <p className="text-sm text-ink/60">— {s.name}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/stories" className="btn btn-primary">
            Read More Stories
          </Link>
        </div>
      </Section>

      <BigCTASection />

      {/* Gallery Preview — only shown once photos exist in public/images/gallery */}
      {previewGallery.length > 0 && (
        <Section className="bg-surface">
          <SectionHeading
            eyebrow="Moments"
            title="Gallery Preview"
            description="A glimpse into our programs, outreach and celebrations."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {previewGallery.map((img) => (
              <Photo key={img.id} src={img.src} alt={img.label} ratio="aspect-square" />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/gallery" className="btn btn-primary">
              View Full Gallery
            </Link>
          </div>
        </Section>
      )}

      {/* Upcoming Events Preview: hidden while siteConfig.showCampaigns is false */}
      {siteConfig.showCampaigns && (
        <Section>
          <SectionHeading
            eyebrow="Get Involved"
            title="Upcoming Events"
            description="Join us in person or support remotely — every event moves our mission forward."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {upcomingEvents.map((e) => (
              <div key={e.slug} className="card overflow-hidden">
                <Visual seed={e.seed} label={e.title} ratio="aspect-[4/3]" className="rounded-none" />
                <div className="p-6">
                  <p className="eyebrow mb-2">{e.date}</p>
                  <h3 className="font-display text-lg font-semibold text-ink mb-2">
                    {e.title}
                  </h3>
                  <p className="text-sm text-ink/65">{e.location}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/events" className="btn btn-outline">
              See All Events & Campaigns
            </Link>
          </div>
        </Section>
      )}

      {/* Contact CTA */}
      <Section className="bg-accent2/10">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-semibold text-ink mb-4">
            Have questions? We'd love to hear from you.
          </h2>
          <p className="text-ink/70 mb-8">
            Whether you want to volunteer, partner, or simply learn more —
            our team is a message away.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <ContactCTA />
            <DonateCTA />
          </div>
        </div>
      </Section>
    </>
  );
}
