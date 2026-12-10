import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="py-8 md:py-12 px-5">
      <div className="max-w-5xl mx-auto">
        <div
          className="relative overflow-hidden rounded-2xl px-6 py-10 md:py-12 flex flex-col items-center justify-center text-center"
          style={{ background: "#1d635e" }}
        >
          {/* ── Halftone dot grid pattern (SVG data URI) ── */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)`,
              backgroundSize: "22px 22px",
              maskImage:
                "radial-gradient(ellipse 90% 90% at 50% 50%, black 30%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 90% 90% at 50% 50%, black 30%, transparent 100%)",
            }}
          />

          {/* ── Corner dot clusters (dense) ── */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.28) 1px, transparent 1px)`,
              backgroundSize: "14px 14px",
              maskImage:
                "radial-gradient(ellipse 60% 60% at 0% 0%, black 0%, transparent 55%), radial-gradient(ellipse 60% 60% at 100% 100%, black 0%, transparent 55%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 60% 60% at 0% 0%, black 0%, transparent 55%), radial-gradient(ellipse 60% 60% at 100% 100%, black 0%, transparent 55%)",
            }}
          />

          {/* ── Subtle inner glow ── */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 65% 65% at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 70%)",
            }}
          />

          {/* ── Content ── */}
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2
              className="font-display text-[28px] sm:text-[36px] md:text-[42px] font-medium leading-[1.1] tracking-[-0.025em] text-white mb-6"
              style={{ color: "#ffffff" }}
            >
              See who shows up when someone needs what you do.
            </h2>

            <div>
              <Link
                href="/start"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0f1d1c] text-[13px] sm:text-[14px] font-semibold uppercase tracking-wider hover:bg-[#f1efe9] transition-colors duration-200 shadow-lg shadow-black/20"
              >
                Get free market check
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
