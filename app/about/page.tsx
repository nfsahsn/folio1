import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AboutSection from "@/components/AboutSection";
import { EngineeringTimeline, TimelineItem } from "@/components/EngineeringTimeline";
import HowIEngineer from "@/components/HowIEngineer";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "About — MD Monjurul Islam Bhuiyan",
  description: "Learn more about the engineer behind the portfolio, project milestones, and engineering process.",
  openGraph: {
    title: "About — MD Monjurul Islam Bhuiyan",
    description: "Project milestones and engineering process of MD Monjurul Islam Bhuiyan.",
    images: [{ url: "/og", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About — MD Monjurul Islam Bhuiyan",
    description: "Project milestones and engineering process of MD Monjurul Islam Bhuiyan.",
    images: ["/og"],
  },
};

const timelineItems: TimelineItem[] = projects
  .slice()
  .sort((a, b) => a.priority - b.priority)
  .map((project, index) => {
    const achievements = [
      project.technicalContribution,
      project.outcome,
    ];

    if (project.summaryMetric) {
      achievements.push(project.summaryMetric.label + ": " + project.summaryMetric.value);
    }

    return {
      id: project.id,
      marker: "Case " + String(index + 1).padStart(2, "0"),
      role: project.name,
      company: project.domain,
      description: project.problem,
      achievements,
    };
  });

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1 pt-24">
        <AboutSection />
        <EngineeringTimeline items={timelineItems} orientation="vertical" />
        <HowIEngineer />
      </main>
      <Footer />
    </>
  );
}
