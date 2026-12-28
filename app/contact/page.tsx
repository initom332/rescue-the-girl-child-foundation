import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { WhatsAppCTA, EmailCTA, DonateCTA } from "@/components/CTARow";
import { siteConfig } from "@/lib/site-config";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Rescue The Girl Child Foundation via WhatsApp, phone or email. Find our location on Google Maps.",
};

export default function ContactPage() {
  const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || siteConfig.formspreeId;
  return (
    <Section className="pt-12 pb-24">
      <div className="max-w-2xl mb-12">
        <p className="eyebrow mb-3">We're Here To Help</p>
        <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-5">
          Contact Us
        </h1>
        <p className="text-ink/70 leading-relaxed">
          Reach us directly by WhatsApp, phone or email, or send us a message below.
          A real person on our team will respond.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="eyebrow mb-1">WhatsApp</p>
              <p className="font-display text-lg text-ink">{siteConfig.whatsappNumber}</p>
            </div>
            <WhatsAppCTA label="Chat Now" className="!py-2.5 !px-5 text-sm" />
          </div>
          <div className="card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
  <div>
    <p className="eyebrow mb-1">WhatsApp</p>
    <p className="font-display text-lg text-ink">{siteConfig.whatsapp2Number}</p>
  </div>
  <a
    href={`${siteConfig.whatsapp2Link}?text=${encodeURIComponent("Hello, I'd like to know more.")}`}
    target="_blank"
    className="btn btn-outline !py-2.5 !px-5 text-sm"
  >
    Chat Now
  </a>
</div>

          <div className="card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
               <div className="card p-6">
  <p className="eyebrow mb-3">Phone</p>
  <div className="space-y-4">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <p className="font-display text-lg text-ink">{siteConfig.phone}</p>
      <a href={`tel:${siteConfig.phoneTel}`} className="btn btn-outline !py-2.5 !px-5 text-sm">
        Call Us
      </a>
    </div>
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <p className="font-display text-lg text-ink">{siteConfig.phone2}</p>
      <a href={`tel:${siteConfig.phone2Tel}`} className="btn btn-outline !py-2.5 !px-5 text-sm">
        Call Us
      </a>
    </div>
  </div>
</div>
          </div>

          <div className="card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="eyebrow mb-1">Email</p>
              <p className="font-display text-lg text-ink">{siteConfig.email}</p>
            </div>
            <EmailCTA label="Send an Email" className="!py-2.5 !px-5 text-sm" />
          </div>

          <div className="card p-6">
            <p className="eyebrow mb-3">Follow Us</p>
            <div className="flex gap-3">
              {Object.entries(siteConfig.social).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  className="h-11 w-11 rounded-full border border-line/20 flex items-center justify-center text-xs uppercase text-ink hover:bg-accent2/15"
                  aria-label={key}
                >
                  {key.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          <DonateCTA className="w-full" />
        </div>

        <div>
          <div className="rounded-2xl overflow-hidden border border-line/20 h-full min-h-[380px]">
            <iframe
              title="Rescue The Girl Child Foundation location"
              src={`https://www.google.com/maps?q=${siteConfig.mapsQuery}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 380 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="text-sm text-ink/60 mt-3">{siteConfig.address}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto mt-20">
        <p className="eyebrow mb-3 text-center">Send A Message</p>
        <h2 className="text-2xl md:text-3xl font-medium text-ink text-center mb-8">
          Sponsor a girl, or ask for help
        </h2>
        <ContactForm formId={formId} />
      </div>
    </Section>
  );
}
