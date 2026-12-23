import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyDonateBar from "@/components/StickyDonateBar";

export const metadata: Metadata = {
  title: {
    default: "Rescue The Girl Child Foundation — Save Her Today. Empower Her for Tomorrow.",
    template: "%s | Rescue The Girl Child Foundation",
  },
  description:
    "Rescue The Girl Child Foundation protects, educates, and empowers vulnerable girls through food and medical supplies, clean water and sanitation, educational support and scholarships, and disaster relief.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,600;0,700;1,500&family=Karla:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-2 focus:left-2 bg-ink text-canvas px-4 py-2 rounded"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyDonateBar />
      </body>
    </html>
  );
}
