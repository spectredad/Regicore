import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import AiSeoClient from "./AiSeoClient";
import "./ai-seo.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-source-serif",
  display: "swap",
});

const title = "AI SEO Services for ChatGPT & AI Search | Regicore";
const description =
  "When buyers ask ChatGPT, Gemini or Google's AI who to hire, Regicore does the work so they hear your name. $1,100 a month ($3,300 first 3 months up front). Free AI check first.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/ai-seo" },
  openGraph: {
    type: "website",
    title,
    description: "Your buyers ask AI who to hire. Regicore makes them hear your name. Free AI check first.",
    url: "/services/ai-seo",
    siteName: "Regicore",
    images: [{ url: "/icon-512.png", width: 512, height: 512, alt: "Regicore" }],
  },
  twitter: {
    card: "summary",
    title,
    description: "Your buyers ask AI who to hire. Regicore makes them hear your name. Free AI check first.",
    images: ["/icon-512.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI SEO",
  description,
  url: "https://www.regicore.com/services/ai-seo",
  provider: { "@id": "https://www.regicore.com/#business" },
  areaServed: ["US", "GB", "CA", "AU"],
  offers: {
    "@type": "Offer",
    price: "1100",
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "1100",
      priceCurrency: "USD",
      unitCode: "MON",
    },
    url: "https://www.regicore.com/services/ai-seo",
  },
};

export default function AiSeoPage() {
  return (
    <div className={`${sourceSerif.variable} aiseo-root`}>
      <AiSeoClient />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
