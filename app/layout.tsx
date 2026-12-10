import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hanyakl.github.io"),
  title: {
    default: "Hany Akl | هاني عقل — رسالة خير",
    template: "%s | Hany Akl"
  },
  description:
    "رسالة خير… وأثر يبقى. مساحة إيمانية وإنسانية للكلمة الطيبة والمعرفة النافعة.",
  applicationName: "Hany Akl",
  category: "education",
  openGraph: {
    type: "website",
    locale: "ar_JO",
    siteName: "Hany Akl | هاني عقل",
    title: "Hany Akl | هاني عقل — رسالة خير",
    description: "رسالة خير… وأثر يبقى | A Message of Goodness"
  },
  twitter: {
    card: "summary",
    title: "Hany Akl | هاني عقل — رسالة خير",
    description: "مساحة إيمانية وإنسانية للكلمة الطيبة والمعرفة النافعة."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#11100e",
  colorScheme: "dark"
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
