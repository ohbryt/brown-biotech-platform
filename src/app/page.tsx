import type { Metadata } from "next";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeHero from "@/components/home/HomeHero";
import ServiceCards from "@/components/home/ServiceCards";
import SampleOutputs from "@/components/home/SampleOutputs";
import Representative from "@/components/home/Representative";
import ProcessSteps from "@/components/home/ProcessSteps";
import FaqSection from "@/components/home/FaqSection";
import ContactForm from "@/components/home/ContactForm";
import HomeFooter from "@/components/home/HomeFooter";

export const metadata: Metadata = {
  title: "브라운바이오텍 | 연구 용역·RNA-seq 분석·타깃 브리프",
  description:
    "노화·대사질환 연구팀과 바이오텍을 위한 연구 용역. 타깃·적응증 브리프(1주, 150만 원부터), RNA-seq 재분석 패키지(2~3주, 300만~500만 원), 논문·과제 통계 패키지(1~2주). 20분 상담으로 시작합니다.",
  alternates: {
    canonical: "/",
    languages: {
      "ko-KR": "/",
      en: "/en",
    },
  },
  openGraph: {
    title: "브라운바이오텍 | 연구 용역·RNA-seq 분석·타깃 브리프",
    description:
      "막힌 연구 데이터를, 결정 가능한 결과물로 바꿉니다. 타깃·적응증 브리프, RNA-seq 재분석, 논문·과제용 통계 패키지.",
    url: "/",
    locale: "ko_KR",
  },
};

export default function Home() {
  return (
    <main>
      <HomeNavbar />
      <HomeHero />
      <ServiceCards />
      <SampleOutputs />
      <Representative />
      <ProcessSteps />
      <FaqSection />
      <ContactForm />
      <HomeFooter />
    </main>
  );
}
