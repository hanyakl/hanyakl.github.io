"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const items = [
  { href: "/media", icon: "🎬", label: "الميديا" },
  { href: "/studio", icon: "✦", label: "الاستوديو" },
  { href: "/settings", icon: "⚙️", label: "الإعدادات" },
  { href: "/projects", icon: "⊞", label: "المزيد" },
  { href: "/favorites", icon: "♥", label: "المفضلة" },
  { href: "/", icon: "⌂", label: "الرئيسية" },
  { href: "/downloads", icon: "⬇", label: "التنزيلات" },
  { href: "/library", icon: "▣", label: "المتابعة" },
  { href: "/search", icon: "⌕", label: "بحث" }
];

export default function BottomNavigation() {
  const pathname = usePathname();
  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);
  return (
    <nav className="rk-global-nav" aria-label="التنقل الرئيسي">
      {items.map(item => {
        const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/");
        return <Link key={item.href} href={item.href} className={active ? "is-active" : ""} aria-current={active ? "page" : undefined} aria-label={item.label}>
          <span className="rk-global-nav-icon" aria-hidden="true">{item.icon}</span>
          <span className="rk-global-nav-label">{item.label}</span>
        </Link>;
      })}
    </nav>
  );
}
