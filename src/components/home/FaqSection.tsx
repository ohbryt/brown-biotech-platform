"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const faqs = [
  {
    q: "NDA를 체결할 수 있나요?",
    a: "가능합니다. 데이터 전달 전에 체결할 수 있습니다.",
  },
  {
    q: "어떤 데이터를 보내야 하나요?",
    a: "상담 후 필요한 파일 형식과 메타데이터를 안내합니다.",
  },
  {
    q: "결과물의 소유권은 누구에게 있나요?",
    a: "계약서에 명시하며, 원칙적으로 의뢰 기관이 사용합니다.",
  },
  {
    q: "수정은 가능한가요?",
    a: "납품 후 1회 범위 내 수정을 포함합니다.",
  },
  {
    q: "세금계산서 발행이 가능한가요?",
    a: "가능합니다.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-center"
        >
          <span className="kicker">FAQ</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            자주 묻는 질문
          </h2>
        </motion.div>

        <div className="mt-10 divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenIndex(isOpen ? null : index);
                      if (!isOpen) {
                        trackEvent("faq_item_expand", { faq_index: index, faq_question: faq.q });
                      }
                    }}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-sm font-semibold text-text transition-colors hover:bg-surface sm:px-6"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={`faq-panel-${index}`} className="px-5 pb-5 text-sm leading-7 text-text-muted sm:px-6">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
