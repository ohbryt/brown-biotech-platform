"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, FlaskConical, Phone } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

const links = [
  { label: "서비스", href: "#services" },
  { label: "샘플 결과물", href: "#samples" },
  { label: "진행 방식", href: "#process" },
  { label: "대표 소개", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export default function HomeNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-dark/90 backdrop-blur"
      aria-label="주요 메뉴"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-cta">
            <FlaskConical className="h-4 w-4 text-white" aria-hidden />
          </span>
          <span className="text-base font-bold tracking-tight text-white">브라운바이오텍</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-white/5 hover:text-amber-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+82-62-715-5377"
            className="ml-1 hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-white/5 hover:text-amber-100 lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            +82-62-715-5377
          </a>
          <a
            href="#contact"
            onClick={() =>
              trackEvent("hero_consultation_cta_click", { cta: "navbar", placement: "navbar" })
            }
            className="btn ml-2 rounded-xl bg-gradient-to-r from-primary to-cta px-4 py-2 text-sm font-semibold text-white hover:from-primary-light hover:to-cta-light"
          >
            20분 상담 신청
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-gray-200 md:hidden"
          aria-expanded={open}
          aria-controls="home-mobile-menu"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      {open && (
        <div id="home-mobile-menu" className="border-t border-white/10 bg-dark md:hidden">
          <div className="space-y-1 px-4 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-amber-100"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+82-62-715-5377"
              className="block rounded-lg px-3 py-3 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-amber-100"
            >
              전화 문의 +82-62-715-5377
            </a>
            <a
              href="#contact"
              onClick={() => {
                setOpen(false);
                trackEvent("hero_consultation_cta_click", { cta: "navbar", placement: "mobile_nav" });
              }}
              className="btn mt-2 block rounded-xl bg-gradient-to-r from-primary to-cta px-4 py-3 text-center text-sm font-semibold text-white"
            >
              20분 상담 신청
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
