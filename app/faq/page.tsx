import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { businessFaq } from "@/lib/business";

const title = "Frequently Asked Questions | Regicore";
const description =
  "Plain-English answers on Regicore's location, Maps Rank Local SEO ($750/month), AI SEO ($1,100/month), guarantees, and how to request a free market check.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faq" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: businessFaq.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

function renderFaqAnswer(question: string, answer: string) {
  if (question === "How do I request a quote?") {
    return (
      <>
        Use the{" "}
        <Link href="/start" className="text-teal underline underline-offset-4">
          market check form at regicore.com/start
        </Link>{" "}
        with your name, email, business, service and city.
      </>
    );
  }

  if (question === "How much does Maps Rank cost?") {
    return (
      <>
        <Link href="/services/local-seo" className="text-teal underline underline-offset-4">
          Maps Rank
        </Link>{" "}
        {answer.replace(/^Maps Rank /, "")}{" "}
        See full{" "}
        <Link href="/pricing" className="text-teal underline underline-offset-4">
          pricing
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="text-teal underline underline-offset-4">
          terms
        </Link>
        .
      </>
    );
  }

  if (question === "How much does AI SEO cost?") {
    return (
      <>
        <Link href="/services/ai-seo" className="text-teal underline underline-offset-4">
          AI SEO
        </Link>{" "}
        {answer.replace(/^AI SEO /, "")}
      </>
    );
  }

  return answer;
}

export default function FaqPage() {
  return (
    <main id="main">
      <Navbar />
      <article className="mx-auto max-w-4xl px-5 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="mb-8 flex items-baseline gap-4 border-b border-line pb-4">
          <span className="index-num text-[15px]">01</span>
          <p className="section-label">FAQ</p>
        </div>

        <h1 className="font-display text-balance text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
          Frequently asked questions
        </h1>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {businessFaq.map((f) => (
            <section className="py-7" key={f.question}>
              <h2 className="font-display text-2xl font-medium text-ink mb-3">{f.question}</h2>
              <p className="text-[15.5px] leading-relaxed text-muted">{renderFaqAnswer(f.question, f.answer)}</p>
            </section>
          ))}
        </div>
      </article>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
