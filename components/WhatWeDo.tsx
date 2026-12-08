import Link from "next/link";

const services = [
  {
    name: "AI SEO",
    href: "/services/ai-seo",
    description: "Make it easier for tools like ChatGPT to find and cite your business when people ask who to hire.",
  },
];

export default function WhatWeDo() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 border-t border-line-low bg-paper px-5 py-8 text-ink sm:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="services-heading"
          className="mb-5 text-center font-display text-4xl font-medium leading-tight tracking-tight sm:mb-6 sm:text-5xl"
        >
          What we do
        </h2>
        <div className="mx-auto max-w-sm">
          {services.map(({ name, href }) => (
            <Link
              key={name}
              href={href}
              className="group block rounded-2xl border border-line-low bg-surface-elevated px-5 py-5 transition-colors hover:border-teal/40 hover:text-teal sm:px-6 sm:py-6"
            >
              <span className="block text-lg font-semibold sm:text-xl">{name}</span>
              <span className="mt-2 block text-sm text-muted group-hover:text-teal transition-colors">
                Learn more <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
