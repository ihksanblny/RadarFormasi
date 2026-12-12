import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fffdf5",
};

export const metadata: Metadata = {
  title: "RadarFormasi — Pemetaan Formasi, SKB CAT & Persaingan CPNS 2026",
  description:
    "Cari dan bandingkan formasi CPNS 2026 berdasarkan jurusan, SKB hanya CAT vs Non-CAT, kuota, gaji, dan prediksi tingkat persaingan.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap"
        />
      </head>
      <body className="min-h-screen overflow-x-clip bg-[#fffdf5] font-sans text-[#111111] antialiased">
        {children}
      </body>
    </html>
  );
}
