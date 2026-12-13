import Link from "next/link";
import { FlaskConical, Mail, Phone } from "lucide-react";

export default function HomeFooter() {
  return (
    <footer className="border-t border-white/10 bg-dark py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-cta">
                <FlaskConical className="h-4 w-4 text-white" aria-hidden />
              </span>
              <span className="text-base font-bold text-white">브라운바이오텍 주식회사</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-gray-400">
              노화·대사질환 연구팀과 바이오텍을 위한 연구 용역. 타깃·적응증 브리프, RNA-seq 재분석,
              논문·과제용 통계 패키지를 제공합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="min-w-0">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">바로가기</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-gray-400">
                <li>
                  <Link href="#services" className="transition-colors hover:text-amber-100">
                    주요 상품
                  </Link>
                </li>
                <li>
                  <Link href="#samples" className="transition-colors hover:text-amber-100">
                    샘플 결과물
                  </Link>
                </li>
                <li>
                  <Link href="#process" className="transition-colors hover:text-amber-100">
                    진행 방식
                  </Link>
                </li>
                <li>
                  <Link href="#faq" className="transition-colors hover:text-amber-100">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/en" className="transition-colors hover:text-amber-100">
                    English version
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="transition-colors hover:text-amber-100">
                    전체 서비스 보기
                  </Link>
                </li>
              </ul>
            </div>

            <div className="min-w-0">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">문의</h2>
              <ul className="mt-4 space-y-3 text-sm text-gray-400">
                <li className="flex min-w-0 items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-gray-500" aria-hidden />
                  <a
                    href="tel:+82-62-715-5377"
                    className="text-sm text-gray-400 transition-colors hover:text-amber-100"
                  >
                    +82-62-715-5377
                  </a>
                </li>
                <li className="flex min-w-0 items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-gray-500" aria-hidden />
                  <a
                    href="mailto:brownbio.ocm@gmail.com"
                    className="min-w-0 break-all text-sm text-gray-400 transition-colors hover:text-amber-100"
                  >
                    brownbio.ocm@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-2 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Brown Biotech Inc.
          </p>
          <p className="text-xs text-gray-500">
            연구 지원용 서비스입니다. 의료적 조언이나 진단·치료를 제공하지 않습니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
