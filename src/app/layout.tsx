import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wrld.press"),
  title: "WRLD.Press | Premium WordPress Hosting & $5,000+ in Free Plugins",
  description:
    "Professional WordPress hosting with $5,000+ worth of premium plugins included free. Part of the WRLD suite of services - enterprise-grade hosting, security, and performance for WordPress sites.",
  keywords: [
    "WordPress hosting",
    "managed WordPress",
    "premium WordPress plugins",
    "WRLD.Press",
    "WRLD.host",
    "enterprise WordPress",
    "WordPress performance",
    "WordPress security",
  ],
  authors: [{ name: "WRLD Inc.", url: "https://wrld.tech" }],
  creator: "WRLD Inc.",
  publisher: "WRLD Inc.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://wrld.press",
    siteName: "WRLD.Press",
    title: "WRLD.Press | Premium WordPress Hosting & $5,000+ in Free Plugins",
    description:
      "Professional WordPress hosting with $5,000+ worth of premium plugins included free. Enterprise-grade performance, security, and support.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WRLD.Press - Premium WordPress Hosting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WRLD.Press | Premium WordPress Hosting",
    description:
      "Professional WordPress hosting with $5,000+ worth of premium plugins included free.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://wrld.press",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#0f1419" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
