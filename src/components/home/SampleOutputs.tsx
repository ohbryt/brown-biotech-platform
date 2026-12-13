"use client";

import { motion } from "framer-motion";
import { FileText, Info, Mail } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const sampleItems = [
  {
    title: "타깃·적응증 브리프",
    body: "후보 순위표, 근거 인용 목록, 리스크·다음 실험 제안 구성 예시",
  },
  {
    title: "RNA-seq 재분석",
    body: "QC 결과 요약, DEG 표 구조, pathway 분석, 논문용 figure 구성 예시",
  },
  {
    title: "논문·과제 통계 패키지",
    body: "분석표 형식, 통계 방법 문단, figure 세트 구성 예시",
  },
];

export default function SampleOutputs() {
  return (
    <section id="samples" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="kicker">샘플 결과물</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            결과물 형태를 먼저 확인하세요
          </h2>
        </motion.div>

        <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-amber-300/60 bg-amber-50/70 p-5">
          <p className="flex items-start gap-2 text-sm leading-6 text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              현재 표시된 항목은 <strong>공개 데이터 기반 예시</strong>입니다. 실제 고객 자료는 포함되어 있지
              않으며, 실제 납품본은 상담 시 NDA 체결 후 별도로 전달드립니다.
            </span>
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {sampleItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              className="card-hover rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <FileText className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 text-base font-bold text-text">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-text-muted">{item.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-7 text-center shadow-sm">
          <p className="text-sm leading-6 text-text-muted">
            현재 다운로드 가능한 샘플 PDF는 준비되어 있지 않습니다. 임의의 파일을 만들어 제공하지 않습니다.
          </p>
          <a
            href="#contact"
            onClick={() => trackEvent("sample_request_click", { placement: "samples_section" })}
            className="btn mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-cta px-7 py-3.5 text-sm font-semibold text-white hover:from-primary-light hover:to-cta-light"
          >
            <Mail className="h-4 w-4" aria-hidden />
            상담 시 샘플을 보내드립니다
          </a>
        </div>
      </div>
    </section>
  );
}
