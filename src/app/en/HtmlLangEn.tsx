"use client";

import { useEffect } from "react";

/** Keeps <html lang> accurate for the English sub-site while the root layout stays Korean-first. */
export default function HtmlLangEn() {
  useEffect(() => {
    document.documentElement.lang = "en";
    return () => {
      document.documentElement.lang = "ko";
    };
  }, []);

  return null;
}
