"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Phone, Send, Mail, ChevronDown } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { SERVICES } from "@/components/home/ServiceCards";

const LANE_BY_SERVICE: Record<string, string> = {
  "target-indication-brief": "business-pipeline",
  "rnaseq-reanalysis": "biostatx",
  "stats-package": "biostatx",
};

const SERVICE_LABEL: Record<string, string> = {
  "target-indication-brief": "타깃·적응증 브리프",
  "rnaseq-reanalysis": "RNA-seq 재분석 패키지",
  "stats-package": "논문·과제 통계 패키지",
};

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [interest, setInterest] = useState("");
  const [isQaMode, setIsQaMode] = useState(false);

  useEffect(() => {
    // ?qa=1 marks the submission as an automated site check so it can be
    // distinguished from a genuine client inquiry downstream.
    const params = new URLSearchParams(window.location.search);
    if (params.get("qa") === "1") setIsQaMode(true);

    const applyStored = () => {
      try {
        const stored = window.sessionStorage.getItem("bb:selectedService");
        if (stored) {
          setInterest(stored);
          window.sessionStorage.removeItem("bb:selectedService");
        }
      } catch {
        // ignore
      }
    };

    applyStored();

    const onServiceSelected = (event: Event) => {
      const detail = (event as CustomEvent<{ serviceId?: string }>).detail;
      if (detail?.serviceId) setInterest(detail.serviceId);
    };

    window.addEventListener("bb:service-selected", onServiceSelected);
    return () => window.removeEventListener("bb:service-selected", onServiceSelected);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const problem = String(data.get("problem") || "").trim();
    const deadline = String(data.get("deadline") || "").trim();
    const serviceId = String(data.get("interest") || "").trim();
    const lane = LANE_BY_SERVICE[serviceId] || "business-pipeline";
    const serviceLabel = SERVICE_LABEL[serviceId] || "일반 문의";

    const attachmentValue = data.get("attachment");
    const hasAttachment =
      attachmentValue instanceof File && attachmentValue.size > 0 && attachmentValue.name !== "";

    trackEvent("contact_form_submit", {
      service_id: serviceId || "none",
      lane,
      has_attachment: hasAttachment,
      is_qa_test: isQaMode,
    });

    const payload = {
      source: isQaMode ? "qa-test" : "main-contact",
      name,
      email,
      company,
      serviceLane: lane,
      serviceName: serviceLabel,
      priority: "Medium",
      problem,
      outcome: problem,
      message: problem,
      timeline: deadline,
      evidenceFiles: data.getAll("attachment"),
    };

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        body: (() => {
          const body = new FormData();
          body.set("source", payload.source);
          body.set("name", payload.name);
          body.set("email", payload.email);
          body.set("company", payload.company);
          body.set("serviceLane", payload.serviceLane);
          body.set("serviceName", payload.serviceName);
          body.set("priority", payload.priority);
          body.set("problem", payload.problem);
          body.set("outcome", payload.outcome);
          body.set("message", payload.message);
          body.set("timeline", payload.timeline);
          body.set("subject", `연구 용역 상담: ${payload.serviceName}`);
          payload.evidenceFiles.forEach((file) => {
            if (file instanceof File && file.size > 0) body.append("evidenceFiles", file);
          });
          return body;
        })(),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error || "제출에 실패했습니다. 잠시 후 다시 시도해 주세요.");
      }

      trackEvent("contact_form_submit_success", { service_id: serviceId || "none", lane });
      setSubmitted(true);
      form.reset();
      setInterest("");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "제출에 실패했습니다. 잠시 후 다시 시도해 주세요.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="kicker">상담 신청</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            20분 상담으로 시작합니다
          </h2>
          <p className="mt-4 text-base leading-7 text-text-muted">
            아래 정보를 남겨 주시면 24시간 이내에 회신드립니다. 파일은 선택 사항입니다.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            {submitted ? (
              <div
                role="status"
                className="rounded-2xl border border-cta/30 bg-cta/5 p-10 text-center sm:p-12"
              >
                <div className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-cta">
                  <CheckCircle2 className="h-7 w-7 text-white" aria-hidden />
                </div>
                <h3 className="text-2xl font-bold text-text">
                  {isQaMode ? "QA 테스트 제출이 접수되었습니다" : "상담 신청이 접수되었습니다"}
                </h3>
                <p className="mt-3 text-text-muted">
                  {isQaMode
                    ? "QA TEST 표시와 함께 기록되었습니다. 실제 문의가 아닙니다."
                    : "24시간 이내에 회신드리겠습니다."}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-semibold text-primary underline underline-offset-4"
                >
                  다른 문의 남기기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                {isQaMode && (
                  <div className="rounded-xl border border-amber-300/70 bg-amber-50 px-4 py-3">
                    <p className="text-sm font-semibold text-amber-900">QA 테스트 모드</p>
                    <p className="mt-1 text-xs leading-5 text-amber-800">
                      이 제출은 자동 점검용이며, 실제 문의와 구분되도록 QA TEST 표시가 함께 기록됩니다.
                    </p>
                  </div>
                )}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-text">
                      이름 <span className="text-cta">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="홍길동"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-text outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className="mb-2 block text-sm font-semibold text-text">
                      소속 <span className="text-cta">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-company"
                      name="company"
                      required
                      autoComplete="organization"
                      placeholder="연구실 또는 회사명"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-text outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-text">
                    이메일 <span className="text-cta">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="name@lab.kr"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-text outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-interest" className="mb-2 block text-sm font-semibold text-text">
                    관심 상품
                  </label>
                  <div className="relative">
                    <select
                      id="contact-interest"
                      name="interest"
                      value={interest}
                      onChange={(event) => setInterest(event.target.value)}
                      className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3.5 pr-10 text-text outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="">선택해 주세요</option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                      <option value="other">그 외 / 잘 모르겠음</option>
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                      aria-hidden
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-problem" className="mb-2 block text-sm font-semibold text-text">
                    현재 막힌 문제 <span className="text-cta">*</span>
                  </label>
                  <textarea
                    id="contact-problem"
                    name="problem"
                    required
                    rows={5}
                    placeholder="예: RNA-seq 데이터는 있는데 DEG 해석과 논문용 figure 제작이 막혀 있습니다."
                    className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-text outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-deadline" className="mb-2 block text-sm font-semibold text-text">
                    희망 마감일
                  </label>
                  <input
                    type="text"
                    id="contact-deadline"
                    name="deadline"
                    placeholder="예: 2026-03-31 submission"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-text outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-attachment" className="mb-2 block text-sm font-semibold text-text">
                    파일 첨부 <span className="font-normal text-text-muted">(선택)</span>
                  </label>
                  <input
                    type="file"
                    id="contact-attachment"
                    name="attachment"
                    multiple
                    className="w-full rounded-xl border border-dashed border-gray-300 bg-surface px-4 py-3.5 text-sm text-text file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white hover:border-primary/40"
                    accept=".pdf,.csv,.tsv,.txt,.xlsx,.xls,.zip,.fastq,.fq,.gz,.png,.jpg,.jpeg,.docx,.pptx"
                  />
                  <p className="mt-2 text-xs leading-5 text-text-muted">
                    상담 후 필요한 형식을 안내드립니다. NDA 체결 후 전달하는 편이 안전합니다.
                  </p>
                </div>

                {error && (
                  <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-cta px-6 py-4 text-base font-semibold text-white shadow-lg shadow-primary/20 hover:from-primary-light hover:to-cta-light disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "접수 중..." : "상담 신청하기"}
                  <Send className="h-4 w-4" aria-hidden />
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-2">
            <div className="h-full rounded-2xl bg-dark p-7 text-white sm:p-8">
              <h3 className="text-lg font-bold">연락처</h3>
              <div className="mt-6 space-y-5">
                <a
                  href="tel:+82-62-715-5377"
                  className="flex items-start gap-3 text-gray-300 transition-colors hover:text-amber-100"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Phone className="h-4 w-4 text-amber-100" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.18em] text-gray-500">전화</span>
                    <span className="mt-0.5 block font-semibold text-white">+82-62-715-5377</span>
                  </span>
                </a>
                <a
                  href="mailto:brownbio.ocm@gmail.com"
                  className="flex min-w-0 items-start gap-3 text-gray-300 transition-colors hover:text-amber-100"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Mail className="h-4 w-4 text-amber-100" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.18em] text-gray-500">이메일</span>
                    <span className="mt-0.5 block break-all font-semibold text-white">
                      brownbio.ocm@gmail.com
                    </span>
                  </span>
                </a>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-sm leading-6 text-gray-400">
                  문의는 24시간 이내에 회신드립니다. NDA는 데이터 전달 전에 체결할 수 있습니다.
                </p>
                <p className="mt-4 text-sm leading-6 text-gray-400">
                  브라운바이오텍 주식회사 · 노화·대사질환 연구 지원
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
