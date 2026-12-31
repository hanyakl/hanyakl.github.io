import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./navigation-pages.css";
import BottomNavigation from "./bottom-navigation";

export const metadata: Metadata = {
  metadataBase: new URL("https://hany-akl-platform.hany73akl.workers.dev"),
  title: {
    default: "رسالة خير | نورٌ يُهدى وأثرٌ يبقى",
    template: "%s | رسالة خير"
  },
  description:
    "رسالة خير… وأثر يبقى. منصة إيمانية وإنسانية تجمع القرآن والذكر والمعرفة النافعة والكلمة الطيبة.",
  applicationName: "رسالة خير",
  category: "education",
  openGraph: {
    type: "website",
    locale: "ar_JO",
    siteName: "رسالة خير",
    title: "رسالة خير | نورٌ يُهدى وأثرٌ يبقى",
    description: "منصة إيمانية وإنسانية للكلمة الطيبة والمعرفة النافعة."
  },
  twitter: {
    card: "summary",
    title: "رسالة خير | نورٌ يُهدى وأثرٌ يبقى",
    description: "منصة إيمانية وإنسانية للكلمة الطيبة والمعرفة النافعة."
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
      <body>
        {children}
        <BottomNavigation />
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token":"f9f3dd4818a748d681bbbe400b89c2c5"}'
        ></script>
      </body>
    </html>
  );
}
