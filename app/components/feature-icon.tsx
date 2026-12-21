import type { SVGProps } from "react";

type FeatureIconName = "quran" | "remembrance" | "hadith" | "radio" | "knowledge" | "humanity" | "video" | "profile";

const paths: Record<FeatureIconName, string[]> = {
  quran: ["M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z", "M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20", "M8 7h8", "M8 11h7"],
  remembrance: ["M12 3v2", "M12 19v2", "M3 12h2", "M19 12h2", "m5.64 5.64 1.42 1.42", "m16.94 16.94 1.42 1.42", "m18.36 5.64-1.42 1.42", "m7.06 16.94-1.42 1.42", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"],
  hadith: ["M5 4.5A2.5 2.5 0 0 1 7.5 2H20v18H7.5A2.5 2.5 0 0 1 5 17.5z", "M5 5H3v15a2 2 0 0 0 2 2h13", "M9 7h7", "M9 11h7", "M9 15h4"],
  radio: ["M4 10v4", "M8 7v10", "M12 4v16", "M16 7v10", "M20 10v4"],
  knowledge: ["M3 5.5A2.5 2.5 0 0 1 5.5 3H12v17H5.5A2.5 2.5 0 0 0 3 22z", "M21 5.5A2.5 2.5 0 0 0 18.5 3H12v17h6.5A2.5 2.5 0 0 1 21 22z", "M6.5 7H9", "M15 7h2.5"],
  humanity: ["M20.8 8.8c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6z", "M8 12h8", "M12 8v8"],
  video: ["m3 7 12-4v18L3 17z", "m15 9 6-3v12l-6-3z", "M7 10h.01", "M7 14h.01"],
  profile: ["M20 21a8 8 0 0 0-16 0", "M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"]
};

export default function FeatureIcon({ name, ...props }: SVGProps<SVGSVGElement> & { name: FeatureIconName }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
    {(paths[name] ?? paths.knowledge).map((d, i) => <path key={i} d={d} />)}
  </svg>;
}
