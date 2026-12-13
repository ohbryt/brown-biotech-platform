"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileText, ShieldCheck, Clock } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export default function HomeHero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-dark text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(217,119,6,0.20),transparent_30%),radial-gradient(circle_at_80%_35%,rgba(180,83,9,0.16),transparent_32%),radial-gradient(circle_at_50%_90%,rgba(146,64,14,0.12),transparent_35%)]" />
      <div className="absolute inset-0 dot-pattern opacity-20" aria-hidden />

      <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-32 lg:px-8 lg:pb-28 lg:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100/90"
        >
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5">브라운바이오텍</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-gray-300">
            연구 용역 · 데이터 분석
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          className="mt-6 text-[2rem] font-semibold leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          막힌 연구 데이터를,
          <span className="mt-1 block text-amber-100 sm:mt-2">결정 가능한 결과물로 바꿉니다</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
          className="mt-6 max-w-3xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8"
        >
          브라운바이오텍은 노화·대사질환 연구팀과 바이오텍을 위해 타깃·적응증 브리프, RNA-seq 재분석,
          논문·과제용 통계 패키지를 제공합니다. AI 분석에 연구자의 판단을 더해, 인용 근거와 다음 행동까지
          정리해 드립니다.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#contact"
            onClick={() =>
              trackEvent("hero_consultation_cta_click", { cta: "primary", placement: "hero" })
            }
            className="btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-cta px-7 py-4 text-base font-semibold text-white shadow-xl shadow-black/25 hover:from-primary-light hover:to-cta-light sm:w-auto"
          >
            20분 상담 신청
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#samples"
            onClick={() =>
              trackEvent("hero_sample_cta_click", { cta: "secondary", placement: "hero" })
            }
            className="btn inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-base font-semibold text-gray-100 backdrop-blur hover:bg-white/10 sm:w-auto"
          >
            <FileText className="h-4 w-4" aria-hidden />
            샘플 결과물 보기
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.32, ease: "easeOut" }}
          className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-400"
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-cta" aria-hidden />
            NDA 가능
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-cta" aria-hidden />
            24시간 이내 회신
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden />
            결과물과 기간을 계약 전에 확정
          </span>
        </motion.p>

        <div className="mt-10 border-t border-white/10 pt-5 text-sm">
          <Link
            href="/en"
            onClick={() => trackEvent("language_switch_click", { from: "ko", to: "en" })}
            className="inline-flex items-center gap-2 text-gray-400 underline-offset-4 transition-colors hover:text-amber-100 hover:underline"
          >
            English version
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
