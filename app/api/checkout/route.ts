import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  try {
    const { amount, frequency, program } = await req.json();

    const amountNumber = Number(amount);
    if (!amountNumber || amountNumber < 1) {
      return NextResponse.json(
        { error: "Please enter a valid donation amount." },
        { status: 400 }
      );
    }

    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
      return NextResponse.json(
        {
          error:
            "Payments are not configured yet. Set STRIPE_SECRET_KEY in your environment to enable Stripe Checkout.",
        },
        { status: 501 }
      );
    }

    const stripe = new Stripe(secretKey, { apiVersion: "2024-06-20" });

    const origin =
      req.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000";

    const isMonthly = frequency === "monthly";
    const amountInCents = Math.round(amountNumber * 100);

    const productName = program
      ? `Donation to ${program} — Rescue The Girl Child Foundation`
      : "Donation — Rescue The Girl Child Foundation";

    const session = await stripe.checkout.sessions.create({
      mode: isMonthly ? "subscription" : "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: productName },
            unit_amount: amountInCents,
            ...(isMonthly ? { recurring: { interval: "month" } } : {}),
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/donate/failed`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Something went wrong creating your checkout session." },
      { status: 500 }
    );
  }
}
