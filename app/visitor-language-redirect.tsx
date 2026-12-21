"use client";

import { useEffect } from "react";

const VISITOR_LANGUAGE_CHECKED = "rk-visitor-language-checked";

export default function VisitorLanguageRedirect() {
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(VISITOR_LANGUAGE_CHECKED) === "1") return;
      window.sessionStorage.setItem(VISITOR_LANGUAGE_CHECKED, "1");
    } catch {}

    const languages = navigator.languages?.length ? navigator.languages : [navigator.language || "ar"];
    const prefersArabic = languages.some((language) => language.toLowerCase().startsWith("ar"));

    // Arabic and English are the currently available complete interface languages.
    // Arabic-speaking visitors stay on the Arabic home page; other visitors see English.
    if (!prefersArabic) {
      window.location.replace("/en");
    }
  }, []);

  return null;
}
