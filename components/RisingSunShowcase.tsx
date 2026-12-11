export default function RisingSunShowcase() {
  return (
    <section aria-labelledby="rising-sun-heading" className="border-t border-line-low bg-paper px-5 py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label text-ink/55">Client result</p>
          <h2 id="rising-sun-heading" className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            Rising Sun Clocks &amp; Gifts
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            A clock shop on New Thippasandra Main Road in Bangalore. Top 3 on Google Maps for &ldquo;clocks in Bangalore&rdquo; for over 7 months.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 divide-x divide-line border-y border-line py-6 text-center">
          <div className="px-2 sm:px-6">
            <p className="font-display text-2xl font-medium tracking-tight text-ink sm:text-4xl">Top 3</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">Google Maps</p>
          </div>
          <div className="px-2 sm:px-6">
            <p className="font-display text-2xl font-medium tracking-tight text-ink sm:text-4xl">51,514</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">Profile views</p>
          </div>
          <div className="px-2 sm:px-6">
            <p className="font-display text-2xl font-medium tracking-tight text-ink sm:text-4xl">25,031</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">Searches</p>
          </div>
        </div>

        <figure className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-line-low">
            {/* This screenshot shows a single search, whose position can vary by location and time. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/rising-sun-google-search.webp"
              alt="Google search for clocks in Bangalore showing Rising Sun Clocks and Gifts in the local results."
              className="block h-auto w-full"
              width={1400}
              height={850}
              decoding="async"
            />
          </div>
          <figcaption className="mt-3 text-center text-xs text-muted">
            Google Business Profile Performance, June to November 2026. Results vary by location and time.
          </figcaption>
        </figure>

        <div className="mt-8 text-center">
          <a
            href="/hardest-working-seo-expert-bangalore#client-result"
            className="inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
          >
            <span>Read the case study</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
