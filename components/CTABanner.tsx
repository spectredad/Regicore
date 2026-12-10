"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="py-8 md:py-12 px-5">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="relative overflow-hidden rounded-2xl px-6 py-10 md:py-12 flex flex-col items-center justify-center text-center"
          style={{ background: "#1d635e" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          viewport={{ once: true, margin: "-60px" }}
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
            <motion.h2
              className="font-display text-[28px] sm:text-[36px] md:text-[42px] font-medium leading-[1.1] tracking-[-0.025em] text-white mb-6"
              style={{ color: "#ffffff" }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.55, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              See who shows up when someone needs what you do.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.45, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <Link
                href="/start"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0f1d1c] text-[13px] sm:text-[14px] font-semibold uppercase tracking-wider hover:bg-[#f1efe9] transition-colors duration-200 shadow-lg shadow-black/20"
              >
                Get free market check
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
