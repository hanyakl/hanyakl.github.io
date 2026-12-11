import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hany Akl | هاني عقل — رسالة خير",
    short_name: "Hany Akl",
    description: "رسالة خير… وأثر يبقى. مساحة إيمانية وإنسانية للكلمة الطيبة والمعرفة النافعة.",
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    display: "standalone",
    background_color: "#11100e",
    theme_color: "#11100e"
  };
}
