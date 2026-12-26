"use client";

import { useState } from "react";

/**
 * Enquiry form delivered by Formspree (https://formspree.io).
 * Submissions are emailed to the address set on the form in your Formspree
 * dashboard. Set NEXT_PUBLIC_FORMSPREE_FORM_ID before building.
 */
export default function ContactForm({ formId }: { formId: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, subject: "New enquiry from the website" }),
      });
      if (res.ok) {
        setStatus("sent");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="card p-8 text-center" role="status">
        <h3 className="font-display text-xl text-ink mb-2">Thank you — message received</h3>
        <p className="text-ink/70">Our team will get back to you as soon as possible.</p>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-line/25 bg-transparent px-4 py-3 outline-none focus:border-accent transition-colors";

  return (
    <form onSubmit={onSubmit} className="card p-6 md:p-8 space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block">
          <span className="text-sm font-medium text-ink">Your name</span>
          <input name="name" required autoComplete="name" className={`${field} mt-2`} />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink">Email</span>
          <input name="email" type="email" required autoComplete="email" className={`${field} mt-2`} />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium text-ink">Phone (optional)</span>
        <input name="phone" type="tel" autoComplete="tel" className={`${field} mt-2`} />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-ink">Message</span>
        <textarea name="message" required rows={5} className={`${field} mt-2 resize-y`} />
      </label>

      {/* Spam trap: real visitors never see or fill this field */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {status === "error" && (
        <p className="text-sm text-accent font-medium" role="alert">
          Sorry, your message couldn't be sent. Please try again, or use WhatsApp or phone instead.
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full sm:w-auto">
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
