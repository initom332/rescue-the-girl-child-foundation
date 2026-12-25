import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { WhatsAppCTA } from "@/components/CTARow";

export const metadata: Metadata = {
  title: "Donation Not Completed",
  robots: { index: false },
};

export default function DonateFailedPage() {
  return (
    <Section className="pt-16 pb-24">
      <div className="max-w-xl mx-auto text-center">
        <p className="eyebrow mb-3">Payment Not Completed</p>
        <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
          Your donation didn't go through.
        </h1>
        <p className="text-ink/70 leading-relaxed mb-8">
          No charge was made to your card. This can happen if the checkout
          window was closed or the payment was declined. You're welcome to
          try again, or reach out if you need help.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/donate" className="btn btn-primary">
            Try Again
          </Link>
          <WhatsAppCTA message="Hello, I had trouble completing my donation." />
        </div>
      </div>
    </Section>
  );
}
