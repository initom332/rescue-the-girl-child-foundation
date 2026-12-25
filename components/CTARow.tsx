import Link from "next/link";
import { whatsappLink, mailtoLink } from "@/lib/site-config";

export function DonateCTA({ className = "" }: { className?: string }) {
  return (
    <Link href="/donate" className={`btn btn-primary ${className}`}>
      Donate Now
    </Link>
  );
}

export function ContactCTA({ className = "" }: { className?: string }) {
  return (
    <Link href="/contact" className={`btn btn-outline ${className}`}>
      Contact Us
    </Link>
  );
}

export function WhatsAppCTA({
  message = "Hello, I'd like to know more.",
  className = "",
  label = "Chat on WhatsApp",
}: {
  message?: string;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      className={`btn btn-outline ${className}`}
    >
      {label}
    </a>
  );
}

export function EmailCTA({
  subject = "Hello",
  className = "",
  label = "Send an Email",
}: {
  subject?: string;
  className?: string;
  label?: string;
}) {
  return (
    <a href={mailtoLink(subject)} className={`btn btn-outline ${className}`}>
      {label}
    </a>
  );
}

export function PartnerVolunteerRow() {
  return (
    <div className="flex flex-wrap gap-3 mt-6">
      <WhatsAppCTA
        message="Hello, I'd like to partner with the Foundation."
        label="Partner With Us"
      />
      <WhatsAppCTA
        message="Hello, I'd like to volunteer with the Foundation."
        label="Become A Volunteer"
      />
    </div>
  );
}

export function BigCTASection() {
  return (
    <section className="py-16 md:py-20 bg-ink text-canvas">
      <div className="wrap text-center max-w-2xl mx-auto">
        <p className="eyebrow text-accent2 mb-3">Support A Girl Child</p>
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          Your gift becomes her chance.
        </h2>
        <p className="text-canvas/75 mb-8">
          Every naira, dollar or pound you give funds school fees, healthcare,
          clean water and emergency relief for a girl who is counting on us.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <DonateCTA />
          <ContactCTA className="!text-canvas !border-canvas/40" />
        </div>
      </div>
    </section>
  );
}
