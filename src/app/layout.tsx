import type { Metadata } from "next";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: { default: "Down Syndrome Foundation Uganda | Health, school and joy for every child", template: "%s | Down Syndrome Foundation Uganda" },
  description: "Down Syndrome Foundation Uganda supports children with Down syndrome and their families with health care, education, sport and skills since 2005.",
  icons: { icon: "/img/logo-sm.png" },
  openGraph: { siteName: "Down Syndrome Foundation Uganda", images: ["/img/dsc01120.webp"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Instrument+Sans:wdth,wght@75..100,500..700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
