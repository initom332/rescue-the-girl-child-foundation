import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/Section";
import Photo from "@/components/Photo";
import { IMAGES } from "@/lib/images";
import DonationForm from "@/components/DonationForm";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Make a one-time or monthly donation to Rescue The Girl Child Foundation, securely processed by Stripe. Apple Pay, Google Pay and cards accepted.",
};

const transparency = [
  { value: "82%", label: "Goes directly to program delivery" },
  { value: "10%", label: "Covers operations & staff" },
  { value: "8%", label: "Fundraising & administration" },
];

const impactAmounts = [
  { amount: "$10", text: "Provides a hygiene kit for one girl for a month." },
  { amount: "$25", text: "Covers a girl's school supplies for one term." },
  { amount: "$50", text: "Funds one health checkup and vaccination visit." },
  { amount: "$100", text: "Sponsors a month of tuition for one girl." },
];

export default function DonatePage() {
  return (
    <>
      <Section className="pt-12 pb-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="eyebrow mb-3">Give Today</p>
            <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
              Your donation is safe, secure and puts a girl first.
            </h1>
            <p className="text-ink/70 leading-relaxed mb-8">
              Every gift — one-time or monthly — funds education, healthcare,
              protection and opportunity for a girl who needs it. Payments
              are processed securely through Stripe; we never see or store
              your card details.
            </p>
            <Photo
              src={IMAGES.donate}
              alt="Two girls celebrating together, arms raised in joy"
              objectPosition="center 20%"
            />
          </div>

          <DonationForm />
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading eyebrow="What Your Gift Does" title="Donation Impact" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactAmounts.map((i) => (
            <div key={i.amount} className="card p-6 text-center">
              <p className="font-display text-3xl font-semibold text-accent mb-2">
                {i.amount}
              </p>
              <p className="text-sm text-ink/65 leading-relaxed">{i.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Transparency" title="Where Your Money Goes" />
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl">
          {transparency.map((t) => (
            <div key={t.label} className="text-center">
              <p className="font-display text-4xl font-semibold text-ink">
                {t.value}
              </p>
              <p className="mt-2 text-sm text-ink/60">{t.label}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-ink/50 mt-8 max-w-2xl">
          Rescue The Girl Child Foundation publishes an annual financial
          report. Request a copy any time via our{" "}
          <a href="/contact" className="underline text-ink">
            Contact page
          </a>
          .
        </p>
      </Section>

      <Section className="bg-surface">
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-center">
          <div>
            <p className="text-2xl mb-2">🔒</p>
            <p className="text-sm font-semibold text-ink">Secure Payments</p>
            <p className="text-xs text-ink/50 mt-1">PCI-compliant via Stripe</p>
          </div>
          <div>
            <p className="text-2xl mb-2">🧾</p>
            <p className="text-sm font-semibold text-ink">Full Transparency</p>
            <p className="text-xs text-ink/50 mt-1">Annual reports available</p>
          </div>
          <div>
            <p className="text-2xl mb-2">💳</p>
            <p className="text-sm font-semibold text-ink">Flexible Options</p>
            <p className="text-xs text-ink/50 mt-1">Cards, Apple Pay, Google Pay</p>
          </div>
        </div>
      </Section>
    </>
  );
}
