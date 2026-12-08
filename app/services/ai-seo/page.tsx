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

const title = "Get Your Business Recommended by ChatGPT | Regicore";
const description =
  "When your customers ask ChatGPT, Gemini or Google's AI who to call, Regicore does the work to make the answer you. $1,100 a month. Free AI check first.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/ai-seo" },
  openGraph: {
    type: "website",
    title: "Get your business recommended by ChatGPT",
    description: "Your customers ask AI who to call. Regicore makes the answer you. Free AI check first.",
    url: "/services/ai-seo",
    siteName: "Regicore",
    images: [{ url: "/icon-512.png", width: 512, height: 512, alt: "Regicore" }],
  },
  twitter: {
    card: "summary",
    title: "Get your business recommended by ChatGPT",
    description: "Your customers ask AI who to call. Regicore makes the answer you. Free AI check first.",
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
