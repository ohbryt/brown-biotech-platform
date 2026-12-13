"use client";

import { motion } from "framer-motion";
import { ClipboardList, FileCheck2, LineChart, PackageCheck } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "20분 상담",
    desc: "문제, 데이터, 마감일을 확인합니다. 이 자리에서 가능 여부를 판단합니다.",
  },
  {
    icon: FileCheck2,
    title: "범위·가격·기간 확정",
    desc: "결과물을 계약 전에 명시합니다. 계약서에는 산출물 목록이 그대로 들어갑니다.",
  },
  {
    icon: LineChart,
    title: "분석과 중간 공유",
    desc: "핵심 결과를 먼저 공유합니다. 방향이 어긋나면 그 시점에 수정합니다.",
  },
  {
    icon: PackageCheck,
    title: "최종 납품",
    desc: "보고서, 표, figure, 다음 행동 제안으로 묶어서 전달합니다.",
  },
];

export default function ProcessSteps() {
  return (
    <section id="process" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="kicker">진행 방식</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            계약부터 납품까지 4단계
          </h2>
          <p className="mt-4 text-base leading-7 text-text-muted">
            각 단계에서 무엇이 확정되고 무엇이 전달되는지 미리 알려드립니다.
          </p>
        </motion.div>

        <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.07, ease: "easeOut" }}
                className="card-hover rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-cta text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-mono text-3xl font-bold text-primary/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold text-text">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-muted">{step.desc}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
