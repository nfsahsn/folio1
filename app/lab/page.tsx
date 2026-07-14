import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LabContent from "@/components/LabContent";

export const metadata: Metadata = {
  title: "Alpha Science Lab | Hardware & Embedded Research",
  description: "Explore open-source FPGA toolchains, ESP32 automation systems, RISC-V processor optimizations, and hardware engineering research projects by MD Monjurul Islam Bhuiyan.",
  openGraph: {
    title: "Alpha Science Lab | Hardware & Embedded Research",
    description: "Open-source FPGA toolchains, ESP32 automation, RISC-V optimization.",
  },
};

export default function LabPage() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1 pt-24">
        <section className="py-24 px-6">
          <div className="max-w-[1200px] mx-auto">
            <h1 className="text-heading-lg font-bold mb-6">Alpha Science Lab</h1>
            <p className="text-body-lg text-text-secondary mb-12 max-w-2xl">
              Research-driven engineering platform — not a company. Supporting technical projects, writing, and open hardware exploration.
            </p>
            <LabContent />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}