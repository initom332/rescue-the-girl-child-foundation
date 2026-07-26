import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/Section";
import Visual from "@/components/Visual";
import { DonateCTA, ContactCTA } from "@/components/CTARow";
import { programs, gallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Programs",
  description:
    "Explore Rescue The Girl Child Foundation's seven core programs: Education, Healthcare, Protection Services, Economic Empowerment, Mentorship, Daily Essentials Support, and Clean Water & Sanitation.",
};

export default function ProgramsPage() {
  return (
    <>
      <Section className="pt-12 pb-8">
        <div className="max-w-2xl">
          <p className="eyebrow mb-3">What We Do</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
            Seven programs. One mission — a future for every girl.
          </h1>
          <p className="text-ink/70 leading-relaxed">
            Each program below addresses a different barrier standing between
            a girl and her potential. Together, they form a complete circle
            of care.
          </p>
        </div>
        <nav className="flex flex-wrap gap-2 mt-8">
          {programs.map((p) => (
            <a
              key={p.slug}
              href={`#${p.slug}`}
              className="btn btn-outline !py-2 !px-4 text-sm"
            >
              {p.name}
            </a>
          ))}
        </nav>
      </Section>

      {programs.map((p, i) => {
        const relatedGallery = gallery
          .filter((g) => g.seed === p.seed)
          .slice(0, 3);
        return (
          <Section
            key={p.slug}
            id={p.slug}
            className={i % 2 === 0 ? "bg-surface scroll-mt-24" : "scroll-mt-24"}
          >
            <div
              className={`grid md:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Visual seed={p.seed} label={p.name} />
              <div>
                <p className="eyebrow mb-3">Program {String(i + 1).padStart(2, "0")}</p>
                <h2 className="text-3xl font-semibold text-ink mb-4">{p.name}</h2>
                <p className="text-ink/70 leading-relaxed mb-4">{p.description}</p>
                <p className="font-semibold text-accent mb-6">{p.impact}</p>
                <div className="flex flex-wrap gap-4">
                  <DonateCTA />
                  <ContactCTA />
                </div>
              </div>
            </div>

            {relatedGallery.length > 0 && (
              <div className="grid grid-cols-3 gap-4 mt-10">
                {relatedGallery.map((img) => (
                  <Visual key={img.id} seed={img.seed + 1} label={img.label} ratio="aspect-square" />
                ))}
              </div>
            )}
          </Section>
        );
      })}

      <Section className="bg-ink text-canvas text-center">
        <h2 className="text-3xl font-semibold mb-4">
          Not sure which program to support?
        </h2>
        <p className="text-canvas/75 max-w-xl mx-auto mb-8">
          Every gift is pooled where the need is greatest, unless you tell us
          otherwise. Reach out and we'll walk you through it.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <DonateCTA />
          <Link href="/contact" className="btn btn-outline !text-canvas !border-canvas/40">
            Contact Us
          </Link>
        </div>
      </Section>
    </>
  );
}
