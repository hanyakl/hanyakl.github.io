import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "رسالة خير",
    short_name: "رسالة خير",
    description: "رسالة خير… وأثر يبقى. مساحة إيمانية وإنسانية للكلمة الطيبة والمعرفة النافعة.",
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    display: "standalone",
    background_color: "#11100e",
    theme_color: "#11100e"
  };
}
