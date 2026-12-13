"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, Coins, Package, Target } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type Service = {
  id: string;
  title: string;
  audience: string;
  duration: string;
  price: string;
  deliverables: string[];
  lane: string;
};

export const SERVICES: Service[] = [
  {
    id: "target-indication-brief",
    title: "타깃·적응증 브리프",
    audience: "새 타깃, 적응증, 약물 재창출 방향을 정해야 하는 연구팀·바이오텍",
    duration: "1주",
    price: "150만 원부터",
    deliverables: [
      "10쪽 내외 보고서",
      "후보 순위표",
      "근거 인용",
      "리스크와 다음 실험 제안",
    ],
    lane: "business-pipeline",
  },
  {
    id: "rnaseq-reanalysis",
    title: "RNA-seq 재분석 패키지",
    audience: "RNA-seq 데이터 해석과 figure에서 막힌 연구팀",
    duration: "2~3주",
    price: "300만~500만 원",
    deliverables: ["QC 보고서", "DEG 표", "pathway 분석", "논문용 figure", "방법 문단 초안"],
    lane: "biostatx",
  },
  {
    id: "stats-package",
    title: "논문·과제 통계 패키지",
    audience: "원고, 과제, 발표 자료의 통계와 그림을 정리해야 하는 연구팀",
    duration: "1~2주",
    price: "상담 후 확정",
    deliverables: ["분석표", "figure", "통계 방법 문단", "수정 대응 메모"],
    lane: "biostatx",
  },
];

export default function ServiceCards() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="kicker">주요 상품</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            세 가지 상품, 기간과 가격이 정해져 있습니다
          </h2>
          <p className="mt-4 text-base leading-7 text-text-muted">
            계약 전에 결과물 범위와 기간을 확정합니다. 범위를 벗어나는 요청은 진행하지 않습니다.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              className="card-hover flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"
            >
              <h3 className="text-xl font-bold text-text">{service.title}</h3>

              <p className="mt-3 text-sm leading-6 text-text-muted">
                <span className="font-semibold text-text">대상: </span>
                {service.audience}
              </p>

              <dl className="mt-5 space-y-2 border-y border-gray-100 py-4 text-sm">
                <div className="flex items-center gap-2">
                  <dt className="inline-flex items-center gap-1.5 font-semibold text-text">
                    <Clock className="h-4 w-4 text-primary" aria-hidden />
                    기간
                  </dt>
                  <dd className="text-text-muted">{service.duration}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <dt className="inline-flex items-center gap-1.5 font-semibold text-text">
                    <Coins className="h-4 w-4 text-primary" aria-hidden />
                    가격
                  </dt>
                  <dd className="text-text-muted">{service.price}</dd>
                </div>
              </dl>

              <div className="mt-5">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-text">
                  <Package className="h-4 w-4 text-primary" aria-hidden />
                  결과물
                </p>
                <ul className="mt-3 space-y-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-6 text-text-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cta" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => {
                  try {
                    window.sessionStorage.setItem("bb:selectedService", service.id);
                  } catch {
                    // sessionStorage unavailable — the form still works without pre-selection.
                  }
                  window.dispatchEvent(
                    new CustomEvent("bb:service-selected", { detail: { serviceId: service.id } }),
                  );
                  trackEvent("service_card_apply_click", {
                    service_id: service.id,
                    service_title: service.title,
                    lane: service.lane,
                  });
                }}
                className="btn mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-primary/25 bg-primary/5 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
              >
                <Target className="h-4 w-4" aria-hidden />
                이 상품 상담 신청
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
