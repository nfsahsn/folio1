import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProjectExplorer from "@/components/ProjectExplorer";

export const metadata: Metadata = {
  title: "Engineering Portfolio & Projects | MD Monjurul Islam Bhuiyan",
  description: "Comprehensive portfolio case studies showcasing projects in RTL synthesis, FPGA computing, ESP32 automation, and robotics.",
  openGraph: {
    title: "Engineering Portfolio & Projects | MD Monjurul Islam Bhuiyan",
    description: "Case studies in RTL design, FPGA, embedded systems, and edge AI.",
    images: [{ url: "/og", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Portfolio & Projects | MD Monjurul Islam Bhuiyan",
    description: "Case studies in RTL design, FPGA, embedded systems, and edge AI.",
    images: ["/og"],
  },
};

export default function WorkPage() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1 pt-24">
        <ProjectExplorer isWorkPage />
      </main>
      <Footer />
    </>
  );
}