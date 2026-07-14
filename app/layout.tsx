import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";
import ErrorBoundary from "@/components/ErrorBoundary";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://monjurul.dev"),
  title: "MD Monjurul Islam Bhuiyan — FPGA, RTL & Embedded Systems Engineer",
  description: "Engineering portfolio for MD Monjurul Islam Bhuiyan — Building intelligent hardware systems from RTL to edge deployment through Alpha Science Lab.",
  openGraph: {
    title: "MD Monjurul Islam Bhuiyan — FPGA, RTL & Embedded Systems Engineer",
    description: "Building intelligent hardware systems from RTL to edge deployment.",
    type: "website",
    locale: "en_US",
    images: [{ url: "/og", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MD Monjurul Islam Bhuiyan — FPGA, RTL & Embedded Systems Engineer",
    description: "Building intelligent hardware systems from RTL to edge deployment.",
    images: ["/og"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "MD Monjurul Islam Bhuiyan",
  "jobTitle": "FPGA, RTL & Embedded Systems Engineer",
  "knowsAbout": [
    "FPGA Design",
    "RTL Coding",
    "Verilog",
    "SystemVerilog",
    "Embedded Systems",
    "ESP32",
    "Robotics",
    "Edge AI"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preload" href="/resume.pdf" as="fetch" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
<body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
         <ScrollProgress />
         <ErrorBoundary>
           {children}
         </ErrorBoundary>
         <ScrollToTop />
       </body>
    </html>
  );
}