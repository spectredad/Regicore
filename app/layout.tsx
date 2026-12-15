import Script from "next/script";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.regicore.com"),
  title: "Local SEO & AI SEO for Businesses | Regicore",
  description:
    "Regicore puts local, B2B and B2C businesses on Google Maps and in AI search answers. Start with a free market check.",
  keywords: ["local SEO", "Google Maps SEO", "AI SEO", "ChatGPT SEO", "Google Business Profile", "Regicore"],
  authors: [{ name: "Regicore" }],
  openGraph: {
    title: "Local SEO & AI SEO for Businesses | Regicore",
    description: "Regicore puts local, B2B and B2C businesses on Google Maps and in AI search answers. Start with a free market check.",
    url: "https://www.regicore.com",
    siteName: "Regicore",
    images: [
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "Regicore logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Local SEO & AI SEO for Businesses | Regicore",
    description: "Regicore puts local, B2B and B2C businesses on Google Maps and in AI search answers. Start with a free market check.",
    images: ["/icon-512.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.regicore.com/#business",
  telephone: "+919739690421",
  image: "https://www.regicore.com/icon-512.png",
  logo: "https://www.regicore.com/icon-512.png",
  address: { "@type": "PostalAddress", streetAddress: "3rd Cross, New Thippasandra", addressLocality: "Bangalore", postalCode: "560075", addressCountry: "IN" },
  name: "Regicore",
  url: "https://www.regicore.com",
  description:
    "Local SEO and AI SEO services for local, B2B and B2C businesses.",
  sameAs: [
    "https://www.linkedin.com/company/regicore",
    "https://instagram.com/regicore2",
    "https://www.facebook.com/profile.php?id=61561059657211",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "varun.l@regicorehq.com",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} bg-paper scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-C1WCJ6N6FZ" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-C1WCJ6N6FZ');`,
          }}
        />
      </head>
      <body className="font-body antialiased">
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zg4jhr1fsc");`}
        </Script>
        {children}
        <Script src="/webmcp.js" strategy="afterInteractive" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
