import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Service | Regicore",
  description: "Terms of Service for Regicore.",
};

export default function TermsPage() {
  return (
    <main id="main">
      <Navbar />
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-32">
        <p className="section-label text-teal">Legal</p>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl leading-tight tracking-tight text-ink">
          Terms of Service
        </h1>
      </article>
      <Footer />
    </main>
  );
}
