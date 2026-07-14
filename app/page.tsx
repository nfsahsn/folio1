import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import EngineeringDomains from "@/components/EngineeringDomains";
import ProjectExplorer from "@/components/ProjectExplorer";
import CapabilityMatrix from "@/components/CapabilityMatrix";
import ResearchSection from "@/components/ResearchSection";
import AlphaLabSection from "@/components/AlphaLabSection";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { featuredProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "MD Monjurul Islam Bhuiyan | FPGA, RTL & Embedded Systems Engineer",
  description: "Engineering portfolio for MD Monjurul Islam Bhuiyan. RTL coding, FPGA acceleration, ESP32 automation systems, robotics controllers, and edge AI deployment.",
  openGraph: {
    title: "MD Monjurul Islam Bhuiyan | FPGA, RTL & Embedded Systems Engineer",
    description: "Engineering portfolio for MD Monjurul Islam Bhuiyan — Building intelligent hardware systems from RTL to edge deployment through Alpha Science Lab.",
  },
};

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1">
        <Hero />
        <EngineeringDomains />
        <ProjectExplorer projects={featuredProjects} isHomepage />
        <CapabilityMatrix />
        <ResearchSection />
        <AlphaLabSection />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}