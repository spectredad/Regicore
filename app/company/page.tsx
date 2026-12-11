import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import FounderTeam from "@/components/FounderTeam";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/company" },
  title: "About Regicore | Local SEO & AI SEO",
  description:
    "Regicore is a Bangalore team run by Varun. We help local, B2B and B2C businesses rank top 3 on Google Maps ($750/month) and get named in AI search answers ($1,100/month).",
};

export default function Company() {
  return (
    <main id="main">
      <Navbar />
      <div className="pt-20">
        <FounderTeam />
      </div>
      <Footer />
    </main>
  );
}
