import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import Photo from "@/components/Photo";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false },
};

export default function DonateSuccessPage() {
  return (
    <Section className="pt-16 pb-24">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
        <div>
          <p className="eyebrow mb-3">Thank You</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
            Your generosity just changed a girl's story.
          </h1>
          <p className="text-ink/70 leading-relaxed mb-4">
            Your donation has been received. A confirmation and receipt have
            been sent to your email by Stripe on our behalf.
          </p>
          <p className="text-ink/70 leading-relaxed mb-8">
            We'll keep you updated on the impact of your gift. If you have
            any questions about your donation, reach out any time.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/" className="btn btn-primary">
              Back to Home
            </Link>
            <Link href="/stories" className="btn btn-outline">
              Read Success Stories
            </Link>
          </div>
        </div>
        <Photo
          src={IMAGES.donationSuccess}
          alt="Children celebrating outdoors, arms raised in joy"
          objectPosition="center 25%"
        />
      </div>
    </Section>
  );
}
