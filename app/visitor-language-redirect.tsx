"use client";

import { useEffect } from "react";

const LANGUAGE_CHECKED = "rk-visitor-language-checked";

export default function VisitorLanguageRedirect() {
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(LANGUAGE_CHECKED) === "1") return;
      window.sessionStorage.setItem(LANGUAGE_CHECKED, "1");
    } catch {}

    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language || "ar"];
    const languages = preferences.map((value) => value.toLowerCase());
    const destination = languages.some((value) => value.startsWith("ar"))
      ? "/"
      : languages.some((value) => value.startsWith("fr"))
        ? "/fr"
        : "/en";

    if (window.location.pathname === "/" && destination !== "/") {
      window.location.replace(destination);
    }
  }, []);

  return null;
}
