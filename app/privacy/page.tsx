import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy | Regicore",
  description: "Plain-English Privacy Policy explaining what Regicore collects from forms and analytics, and how to delete your data.",
};

export default function PrivacyPage() {
  return (
    <main id="main">
      <Navbar />
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 text-ink">
        <p className="section-label text-teal">Legal</p>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl leading-tight tracking-tight text-ink">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-muted">Last updated: December 27, 2026</p>

        <div className="mt-10 space-y-10 text-[15.5px] leading-relaxed text-muted">
          <section className="space-y-3">
            <p>
              We keep this simple. When you submit a form on regicore.com, we collect the name, work email, business
              details, and answers you type into the form so we can run your market check or AI check and reply to you.
            </p>
            <p>
              We store form submissions in Cloudflare D1 and do not sell, rent, or trade your details to anyone.
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">Analytics and consent</h2>
            <p>
              We use Google Analytics 4 and Microsoft Clarity to see which pages visitors read and where enquiries come
              from. Both tools stay off until you click Accept on the analytics banner. If you decline, our site and
              enquiry forms still work normally without analytics cookies.
            </p>
            <p>
              When analytics are enabled, form submission events only send a predefined source category (such as Google
              Search, ChatGPT, or referral), never free-text personal details. You can change your analytics choice at
              any time using the Cookie settings button in the footer.
            </p>
          </section>

          <section className="space-y-3 border-t border-line-low pt-8">
            <h2 className="font-display text-2xl font-medium tracking-tight text-ink">Your data &amp; deletion</h2>
            <p>
              Want a copy of what you submitted, or want us to delete it? Email{" "}
              <a href="mailto:varun.l@regicorehq.com" className="text-ink underline underline-offset-4 hover:text-teal">
                varun.l@regicorehq.com
              </a>{" "}
              from the address you used and we will remove it within 7 days.
            </p>
            <p>
              Regicore, 3rd Cross, New Thippasandra, Bangalore 560075, India.
            </p>
          </section>
        </div>
      </article>
      <Footer />
    </main>
  );
}
