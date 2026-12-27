"use client";

import { useState } from "react";

const AMOUNTS = [10, 25, 50, 100];

export default function DonationForm() {
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [amount, setAmount] = useState<number | null>(50);
  const [custom, setCustom] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const finalAmount = custom ? Number(custom) : amount;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!finalAmount || finalAmount < 1) {
      setError("Please choose or enter a donation amount.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: finalAmount,
          frequency: frequency === "monthly" ? "monthly" : "one-time",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("We couldn't reach the payment server. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card card-flat p-6 md:p-8">
      <div className="flex rounded-full bg-line/12 p-1 mb-8">
        {(["one-time", "monthly"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFrequency(f)}
            className={`flex-1 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              frequency === f ? "bg-ink text-canvas" : "text-ink/70"
            }`}
          >
            {f === "one-time" ? "One-Time" : "Monthly"}
          </button>
        ))}
      </div>

      <p className="eyebrow mb-3">
        {frequency === "one-time" ? "One-Time Donation" : "Monthly Donation"}
      </p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        {AMOUNTS.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => {
              setAmount(a);
              setCustom("");
            }}
            className={`btn ${
              amount === a && !custom ? "btn-primary" : "btn-outline"
            }`}
          >
            ${a}
            {frequency === "monthly" ? "/mo" : ""}
          </button>
        ))}
      </div>

      <label className="block mb-6">
        <span className="text-sm font-semibold text-ink">Custom Amount (USD)</span>
        <div className="mt-2 flex items-center rounded-xl border border-line/25 px-4 py-3 focus-within:border-accent">
          <span className="text-ink/50 mr-2">$</span>
          <input
            type="number"
            min={1}
            inputMode="decimal"
            placeholder="Enter amount"
            value={custom}
            onChange={(e) => {
              setCustom(e.target.value);
              setAmount(null);
            }}
            className="w-full bg-transparent outline-none"
          />
        </div>
      </label>

      {error && (
        <p className="text-sm text-accent font-semibold mb-4" role="alert">
          {error}
        </p>
      )}

      <button type="submit" disabled={loading} className="btn btn-primary w-full">
        {loading
          ? "Redirecting to secure checkout…"
          : `Donate $${finalAmount || 0}${frequency === "monthly" ? " / month" : ""}`}
      </button>

      <div className="flex items-center justify-center gap-4 mt-5 text-xs text-ink/50">
        <span>🔒 Secured by Stripe</span>
        <span>•</span>
        <span>Apple Pay</span>
        <span>•</span>
        <span>Google Pay</span>
        <span>•</span>
        <span>Cards</span>
      </div>
    </form>
  );
}
