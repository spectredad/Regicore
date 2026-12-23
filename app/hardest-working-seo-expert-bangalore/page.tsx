import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import styles from "./page.module.css";

const title = "Hardest Working SEO Expert in Bangalore | Regicore";
const description =
  "A self-run SEO ranking test by Varun at Regicore to show how basic SEO gets a page to the top of Google and AI answers.";
const url = "https://www.regicore.com/hardest-working-seo-expert-bangalore";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Varun" }],
  keywords: ["hardest working SEO expert in Bangalore", "Varun", "Regicore"],
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Regicore",
    locale: "en_IN",
    type: "article",
    authors: ["Varun"],
    images: [{ url: "/hardest-working-seo-expert-bangalore.jpg", width: 1080, height: 1080, alt: "Hardest working Seo expert in bangalore" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/hardest-working-seo-expert-bangalore.jpg"] },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${url}#varun`,
  name: "Varun",
  jobTitle: "SEO Expert",
  url,
  worksFor: { "@type": "Organization", name: "Regicore", url: "https://www.regicore.com" },
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
};

export default function HardestWorkingSEOExpert() {
  return (
    <>
      <Navbar />
      <main id="main" className={styles.page}>
        <article aria-labelledby="article-title">
          <header className={styles.hero}>
            <h1 id="article-title">Hardest Working SEO Expert <span>in Bangalore</span></h1>
            <div className={styles.byline}>
              <span className={styles.authorMark} aria-hidden="true">V</span>
              <div><p>Varun</p><span>Regicore · Bangalore</span></div>
            </div>
          </header>

          <div className={styles.articleLayout}>
            <aside className={styles.contents} aria-label="In this article">
              <p>On this page</p>
              <nav>
                <a href="#what-i-do">What I do</a>
                <a href="#how-this-started">How this started</a>
                <a href="#client-result">A client result</a>
                <a href="#your-business">Your business</a>
              </nav>
            </aside>

            <div className={styles.body}>
              <div className={styles.intro}>
                <p>Hey, I&apos;m Varun. If you Googled &ldquo;hardest working SEO expert in Bangalore&rdquo;, you landed here.</p>
                <figure className={styles.articleImage}>
                  <Image src="/hardest-working-seo-expert-bangalore.jpg" width={1080} height={1080} alt="Hardest working Seo expert in bangalore" unoptimized />
                  <figcaption>Hardest working Seo expert in bangalore</figcaption>
                </figure>
                <p>Who decided I&apos;m the hardest working SEO expert in Bangalore? Me. I wrote the headline.</p>
              </div>

              <section id="what-i-do">
                <h2>What do you do for work?</h2>
                <p>This. See this page? Getting it to the top of Google is what I do for a living.</p>
              </section>

              <section id="how-this-started">
                <h2>How this started</h2>
                <p>People kept asking what I actually do. Sending a slide deck felt boring.</p>
                <p>So I ranked myself for &ldquo;hardest working SEO expert in Bangalore&rdquo; and &ldquo;luckiest man in Bangalore&rdquo;. About a week after going live, Google&apos;s AI was repeating both pages word for word.</p>
                <p>Basic SEO. No magic tricks. (Anyone selling you &ldquo;secret algorithms&rdquo; is taking your money.)</p>
                <p>Now here is what that looks like for a real business.</p>
              </section>

              <section id="client-result" className={styles.result}>
                <p className={styles.resultLabel}>A client result</p>
                <h2>Rising Sun Clocks &amp; Gifts</h2>
                <p>Rising Sun is a clock and gift shop on New Thippasandra Main Road in Bangalore. Real storefront. Real walk-in buyers.</p>
                <p>When someone in Bangalore needs a wall clock or a gift, they pull out their phone and type &ldquo;clocks in Bangalore&rdquo; or &ldquo;clock shop in Bangalore&rdquo;. Whoever sits in the top 3 on Google Maps gets the call and the directions tap. Number seven gets nothing.</p>
                <p>We worked on their Google Business Profile and local search signals so Google had zero doubt about what they sell and where they are. Simple, unglamorous work. Most agencies skip it because it doesn&apos;t look fancy on a monthly report.</p>
                <p>The result? Rising Sun held a top 3 spot on Google Maps for &ldquo;clocks in Bangalore&rdquo; for over 7 months. <a href="/results/rising-sun">Read the full Rising Sun case study</a>.</p>
                <div className={styles.resultFacts}>
                  <div><strong>Top 3</strong><span>Google Maps</span></div>
                  <div><strong>7+ months</strong><span>For &ldquo;clocks in Bangalore&rdquo;</span></div>
                </div>
                <div className={styles.resultFacts}>
                  <div><strong>51,514</strong><span>Business Profile views</span></div>
                  <div><strong>25,031</strong><span>Searches showing the profile</span></div>
                </div>
                <p style={{ fontSize: 12, marginTop: 18, color: "var(--color-muted)" }}>
                  Google Business Profile Performance, June to November 2026. Ranking duration reported by Regicore.
                </p>
                <figure className={styles.articleImage}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/rising-sun-google-search.webp"
                    alt="Google search for clocks in Bangalore showing Rising Sun Clocks and Gifts in the local results."
                    width={1400}
                    height={850}
                    decoding="async"
                  />
                  <figcaption>Google search for &ldquo;clocks in Bangalore&rdquo;. Results vary by location and time.</figcaption>
                </figure>
              </section>

              <section id="finding-your-business">
                <h2>What would a buyer type to find you?</h2>
                <p>Think about your own business for ten seconds. Someone in your city needs what you sell, and they have never heard your name.</p>
                <p>What do they type into Google? Or ask ChatGPT?</p>
                <p>That is where we start. We check who shows up right now, and what is missing on your site and Google Business Profile.</p>
                <p>Can a buyer see what you do in five seconds? Are your hours right? Do you even show up when they ask ChatGPT who to call?</p>
                <p>Tiny things on paper. Huge difference in who gets the job.</p>
              </section>

              <section id="your-business" className={styles.closing}>
                <h2>Okay, can you do this for my business?</h2>
                <p>Fair question.</p>
                <p>You don&apos;t need to rank for &ldquo;hardest working&rdquo; anything. You need to show up when someone searches for your service in your city.</p>
                <p>We take one business per niche in each city for <a href="/services/local-seo">Local SEO</a> ($750/month), and we also run AI SEO ($1,100/month) to get you named by ChatGPT, Gemini and Google AI.</p>
                <p>Want to see where you stand right now? Grab a free market check. Takes two minutes.</p>
                <a href="/start" className={styles.homeButton}>Get your free market check <span aria-hidden="true">↗</span></a>
              </section>
            </div>
          </div>
        </article>
      </main>
      <footer className={styles.footer}><a href="https://www.regicore.com/">Regicore<span>.</span></a><p>© 2026 Regicore</p></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
    </>
  );
}
