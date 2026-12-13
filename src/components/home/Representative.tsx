"use client";

import { motion } from "framer-motion";
import { GraduationCap, Stethoscope, Microscope, Dna } from "lucide-react";

const focusAreas = [
  { icon: Microscope, label: "노화와 대사질환" },
  { icon: Stethoscope, label: "인크레틴 치료제" },
  { icon: Dna, label: "내분비·심혈관 주제" },
  { icon: GraduationCap, label: "RNA-seq·임상 샘플 기반 유전체 연구" },
];

export default function Representative() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-center"
        >
          <span className="kicker">대표 소개</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            오창명, 브라운바이오텍 대표
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="mx-auto mt-8 max-w-3xl rounded-2xl border border-gray-200 bg-surface p-7 sm:p-9"
        >
          <p className="text-base leading-8 text-text">
            GIST 의생명공학 분야 교수이자 의사과학자로, 노화 및 대사질환 연구실을 이끌고 있습니다.
          </p>
          <p className="mt-4 text-base leading-8 text-text">
            연구 분야는 노화와 대사질환, 인크레틴 치료제, 내분비·심혈관 주제, RNA-seq와 임상 샘플 데이터 기반
            유전체 연구입니다.
          </p>

          <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <li
                  key={area.label}
                  className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="text-sm font-medium leading-6 text-text">{area.label}</span>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
