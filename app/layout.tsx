import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hany Akl | هاني عقل — رسالة خير",
    template: "%s | Hany Akl"
  },
  description:
    "رسالة خير… وأثر يبقى. مساحة إيمانية وإنسانية للكلمة الطيبة والمعرفة النافعة.",
  applicationName: "Hany Akl",
  openGraph: {
    type: "website",
    title: "Hany Akl | هاني عقل — رسالة خير",
    description: "A Message of Goodness"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#11100e"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
