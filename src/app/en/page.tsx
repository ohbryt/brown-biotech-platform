import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import About from "@/components/About";
import Platform from "@/components/Platform";
import WaveDifference from "@/components/WaveDifference";
import Services from "@/components/Services";
import ProofAndPartner from "@/components/ProofAndPartner";
import Process from "@/components/Process";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import HtmlLangEn from "./HtmlLangEn";

export const metadata: Metadata = {
  title: "Brown Biotech | Research Services · RNA-seq Analysis · Target Briefs",
  description:
    "Research services for aging, metabolic disease, and biotech teams: target & indication briefs, RNA-seq reanalysis, and manuscript-ready statistics packages. Start with a 20-minute consultation.",
  alternates: {
    canonical: "/en",
    languages: {
      "ko-KR": "/",
      en: "/en",
    },
  },
  openGraph: {
    title: "Brown Biotech | Research Services · RNA-seq Analysis · Target Briefs",
    description:
      "Target & indication briefs, RNA-seq reanalysis, and manuscript-ready statistics packages for research teams.",
    url: "/en",
    locale: "en_US",
  },
};

export default function EnglishHome() {
  return (
    <main>
      <HtmlLangEn />
      <Navbar />
      <Hero />
      <StatsStrip />
      <About />
      <Platform />
      <WaveDifference />
      <Services />
      <ProofAndPartner />
      <Process />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </main>
  );
}
