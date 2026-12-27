"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

/**
 * Enquiry form for sponsors/partners and for people asking for help.
 * - With NEXT_PUBLIC_FORMSPREE_FORM_ID set, submissions are emailed by Formspree.
 * - Without it, the message opens in WhatsApp (prefilled) so the form still works.
 */

const PROGRAMS = [
  "Food & Medical Supplies",
  "Clean Water & Sanitation",
  "Educational Support & Scholarships",
  "Disaster Relief",
];

type Kind = "sponsor" | "need";
type Status = "idle" | "sending" | "sent" | "whatsapp" | "error";

const KIND_LABEL: Record<Kind, string> = {
  sponsor: "Sponsor / Partner",
  need: "Someone in need",
};

const FIELD_LABEL: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  organisation: "Organisation",
  support_area: "Area to support",
  how_to_help: "How I'd like to help",
  location: "Location",
  help_for: "Help is for",
  help_needed: "Help needed",
  message: "Message",
};

export default function ContactForm({ formId }: { formId?: string }) {
  const [kind, setKind] = useState<Kind>("sponsor");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (raw._gotcha) return; // spam trap filled in
    delete raw._gotcha;
    const data = Object.fromEntries(Object.entries(raw).filter(([, v]) => String(v).trim() !== ""));

    // No Formspree ID yet: hand the message to WhatsApp instead (must run before any await)
    if (!formId) {
      const lines = [
        `Hello, I'm writing as: ${KIND_LABEL[kind]}`,
        ...Object.entries(data).map(([k, v]) => `${FIELD_LABEL[k] || k}: ${v}`),
      ];
      window.open(`${siteConfig.whatsappLink}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
      setStatus("whatsapp");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiry_type: KIND_LABEL[kind],
          ...data,
          subject: `[${KIND_LABEL[kind]}] New enquiry from the website`,
        }),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent" || status === "whatsapp") {
    return (
      <div className="card card-flat p-8 text-center page-in" role="status">
        <h3 className="font-display text-xl text-ink mb-2">
          {status === "sent" ? "Thank you — message received" : "Almost done — press send in WhatsApp"}
        </h3>
        <p className="text-ink/70 mb-6">
          {status === "sent"
            ? "Our team will get back to you as soon as possible."
            : "We opened WhatsApp with your message ready. Press send there to deliver it to our team."}
        </p>
        <button className="btn btn-outline" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-line/25 bg-transparent px-4 py-3 outline-none transition-all duration-300 focus:border-accent focus:ring-2 focus:ring-accent/20";
  const label = "text-sm font-medium text-ink";

  const choice = (value: Kind, title: string, sub: string) => (
    <label
      className={`cursor-pointer rounded-xl border p-4 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${
        kind === value ? "border-accent bg-accent/10" : "border-line/25 hover:border-accent/50"
      }`}
    >
      <input
        type="radio"
        name="inquiry_kind"
        value={value}
        checked={kind === value}
        onChange={() => setKind(value)}
        className="sr-only"
      />
      <span className="block font-display text-lg text-ink">{title}</span>
      <span className="block text-sm text-ink/60 mt-1">{sub}</span>
    </label>
  );

  return (
    <form onSubmit={onSubmit} className="card card-flat p-6 md:p-8 space-y-6">
      <fieldset>
        <legend className={`${label} mb-3`}>I am a…</legend>
        <div className="grid sm:grid-cols-2 gap-3">
          {choice("sponsor", "Sponsor / Partner", "I want to support or partner with the Foundation")}
          {choice("need", "Someone in need", "I need help, or I'm asking on behalf of someone")}
        </div>
      </fieldset>

      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block">
          <span className={label}>Your name</span>
          <input name="name" required autoComplete="name" className={`${field} mt-2`} />
        </label>
        <label className="block">
          <span className={label}>Phone{kind === "need" ? "" : " (optional)"}</span>
          <input name="phone" type="tel" required={kind === "need"} autoComplete="tel" className={`${field} mt-2`} />
        </label>
      </div>

      <label className="block">
        <span className={label}>Email{kind === "need" ? " (optional)" : ""}</span>
        <input name="email" type="email" required={kind === "sponsor"} autoComplete="email" className={`${field} mt-2`} />
      </label>

      {kind === "sponsor" ? (
        <div key="sponsor" className="space-y-5 page-in">
          <label className="block">
            <span className={label}>Organisation (optional)</span>
            <input name="organisation" autoComplete="organization" className={`${field} mt-2`} />
          </label>
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={label}>Area I'd like to support</span>
              <select name="support_area" defaultValue="" className={`${field} mt-2`}>
                <option value="">Where it's needed most</option>
                {PROGRAMS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={label}>How I'd like to help</span>
              <select name="how_to_help" defaultValue="" className={`${field} mt-2`}>
                <option value="">Not sure yet</option>
                <option>One-time gift</option>
                <option>Monthly giving</option>
                <option>Partnership</option>
                <option>Donating supplies</option>
                <option>Volunteering</option>
              </select>
            </label>
          </div>
        </div>
      ) : (
        <div key="need" className="space-y-5 page-in">
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={label}>Town / area</span>
              <input name="location" required className={`${field} mt-2`} />
            </label>
            <label className="block">
              <span className={label}>The help is for</span>
              <select name="help_for" defaultValue="" className={`${field} mt-2`}>
                <option value="">Choose one</option>
                <option>Myself</option>
                <option>My child</option>
                <option>A child I know</option>
                <option>A family or community</option>
              </select>
            </label>
          </div>
          <label className="block">
            <span className={label}>Kind of help needed</span>
            <select name="help_needed" defaultValue="" className={`${field} mt-2`}>
              <option value="">Not sure / other</option>
              {PROGRAMS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <p className="text-sm text-ink/60 leading-relaxed rounded-xl bg-accent/10 px-4 py-3">
            Share only what you're comfortable with. We treat every request in confidence. If a child is in
            immediate danger, call us on {siteConfig.phone} or your local emergency services right away.
          </p>
        </div>
      )}

      <label className="block">
        <span className={label}>Message</span>
        <textarea name="message" required rows={5} className={`${field} mt-2 resize-y`} />
      </label>

      {/* Spam trap: real visitors never see or fill this field */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {status === "error" && (
        <p className="text-sm text-accent font-medium" role="alert">
          Sorry, your message couldn't be sent. Please try again, or use WhatsApp or phone instead.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full sm:w-auto">
          {status === "sending" ? "Sending…" : formId ? "Send Message" : "Send via WhatsApp"}
        </button>
        {!formId && (
          <p className="text-xs text-ink/50">Your message opens in WhatsApp, ready to send.</p>
        )}
      </div>
    </form>
  );
}
