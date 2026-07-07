import type { Metadata } from "next";
import Script from "next/script";
import { LegacyScripts } from "@/components/LegacyScripts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zilaun Training Institute",
  description:
    "Achieve academic excellence with Zilaun Training Institute. We offer expert school tuitions, dedicated NEET preparation, and industry-ready tech programs.",
  icons: {
    icon: "/images/img/zilaun-logo.jpg",
    shortcut: "/images/img/zilaun-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="no-js" lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="/css/vendors.min.css" />
        <link rel="stylesheet" href="/css/icon.min.css" />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/responsive.css" />
        <link rel="stylesheet" href="/demos/elearning/elearning.css" />
      </head>
      <body
        data-mobile-nav-trigger-alignment="right"
        data-mobile-nav-style="modern"
        data-mobile-nav-bg-color="#313e3b"
      >
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18246493506"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18246493506');
          `}
        </Script>
        {children}
        <LegacyScripts />
      </body>
    </html>
  );
}
