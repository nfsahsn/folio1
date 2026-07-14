"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Project, Artifact, Metric } from "@/data/projects";

interface ProjectDetailContentProps {
  project: Project;
  tocItems: { id: string; title: string }[];
  hasCoverImage: boolean;
  hasMetrics: boolean;
  hasArtifacts: boolean;
  hasLessons: boolean;
  hasLimitations: boolean;
  hasNextWork: boolean;
  hasMyContribution: boolean;
  hasTeamContribution: boolean;
}

export default function ProjectDetailContent({ project, tocItems, hasCoverImage, hasMetrics, hasArtifacts, hasLessons, hasLimitations, hasNextWork, hasMyContribution, hasTeamContribution }: ProjectDetailContentProps) {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sectionIds = tocItems.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-100px 0px -60% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [tocItems]);

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12">
      <div className="lg:hidden sticky top-16 z-10 bg-bg-primary/80 backdrop-blur-sm py-2 border-b border-border-subtle mb-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-none">
          {tocItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`whitespace-nowrap text-caption px-2 py-1 rounded-full transition-colors ${
                activeSection === item.id
                  ? "bg-accent-primary/20 text-accent-primary"
                  : "text-text-tertiary hover:text-text-secondary"
              }`}
            >
              {item.title}
            </a>
          ))}
        </div>
      </div>

      <div className="mb-12 border-b border-border-subtle pb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
          <h1 className="text-display-md font-semibold text-text-primary">{project.name}</h1>
          <span
            className={`px-3 py-1 text-overline font-semibold rounded self-start ${domainColors[project.domain]}`}
          >
            {project.domain.toUpperCase()}
          </span>
        </div>

{hasCoverImage && project.coverImage && (
           <div className="mt-6 rounded-xl overflow-hidden border border-border-subtle bg-bg-secondary relative aspect-video">
             <Image
               src={project.coverImage}
               alt={`${project.name} cover`}
               fill
               className="object-cover"
               priority
             />
           </div>
         )}

        <div className="flex flex-wrap gap-2 mb-4 mt-6">
          <span className="inline-flex items-center text-caption font-semibold px-2.5 py-1 rounded border border-border-subtle bg-bg-tertiary text-text-secondary uppercase tracking-wider">
            {project.status}
          </span>
          <span className={`inline-flex items-center text-caption font-semibold px-2.5 py-1 rounded border uppercase tracking-wider ${proofStatusColors[project.proofStatus]}`}>
            {project.proofStatus === "verified" ? "Verified" :
             project.proofStatus === "partial" ? "Partial" :
             project.proofStatus === "pending" ? "Pending" : "Private"}
          </span>
          {project.roleFit.map((role) => (
            <span key={role} className="inline-flex items-center text-caption px-2.5 py-1 rounded-full font-medium text-text-secondary bg-bg-tertiary border border-border-subtle">
              {role}
            </span>
          ))}
        </div>

        {project.tools.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span key={tool} className="text-body-sm text-text-secondary bg-bg-secondary px-3 py-1 rounded border border-border-subtle">
                {tool}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
          <nav aria-label="Table of contents">
            <h3 className="text-caption font-semibold text-text-tertiary mb-4 uppercase tracking-wider">
              Case Study Chapters
            </h3>
            <ul className="space-y-3 border-l border-border-subtle pl-4">
              {tocItems.map((item) => (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    className={`block text-body-sm py-1 transition-all duration-200 ${
                      activeSection === item.id
                        ? "text-accent-primary translate-x-1 font-medium"
                        : "text-text-secondary hover:text-accent-primary hover:translate-x-1"
                    }`}
                  >
                    {item.title}
                  </a>
                  {activeSection === item.id && (
                    <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent-primary" />
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="lg:col-span-9 space-y-12">
{coreSections.map((section) => (
             <section
               key={section.id}
               id={section.id}
               className="scroll-mt-24 border-b border-border-subtle/50 pb-8 last:border-0 last:pb-0"
             >
               <h2 className="text-heading-sm font-semibold text-text-primary mb-4">
                 {section.title}
               </h2>
               <p className="text-body-md text-text-secondary leading-relaxed max-w-3xl">
                 {project[section.key]}
               </p>
{section.key === "architecture" && project.artifacts?.some(a => a.type === "diagram") && (
                  <div className="mt-6 rounded-xl overflow-hidden border border-border-subtle bg-bg-secondary relative aspect-video">
                    <Image
                      src={project.artifacts.find(a => a.type === "diagram")?.url || ""}
                      alt={`${project.name} architecture diagram`}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                )}
             </section>
           ))}

           {hasMyContribution && (
             <section id="my-contribution" className="scroll-mt-24 border-b border-border-subtle/50 pb-8">
               <h2 className="text-heading-sm font-semibold text-text-primary mb-4">My Contribution</h2>
               <p className="text-body-md text-text-secondary leading-relaxed max-w-3xl">
                 {project.myContribution}
               </p>
             </section>
           )}

           {hasTeamContribution && (
             <section id="team-contribution" className="scroll-mt-24 border-b border-border-subtle/50 pb-8">
               <h2 className="text-heading-sm font-semibold text-text-primary mb-4">Team Contribution</h2>
               <p className="text-body-md text-text-secondary leading-relaxed max-w-3xl">
                 {project.teamContribution}
               </p>
             </section>
           )}

           {hasMetrics && (
            <section id="metrics" className="scroll-mt-24 border-b border-border-subtle/50 pb-8">
              <h2 className="text-heading-sm font-semibold text-text-primary mb-6">Metrics</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.metrics!.map((metric: Metric, i: number) => (
                  <div key={i} className="p-4 bg-bg-secondary border border-border-subtle rounded-lg">
                    <div className="text-heading-md font-semibold text-accent-primary mb-1">{metric.value}</div>
                    <div className="text-body-sm font-medium text-text-primary">{metric.label}</div>
                    {metric.context && (
                      <div className="text-caption text-text-tertiary mt-1">{metric.context}</div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {hasArtifacts && (
            <section id="artifacts" className="scroll-mt-24 border-b border-border-subtle/50 pb-8">
              <h2 className="text-heading-sm font-semibold text-text-primary mb-6">Artifacts & Evidence</h2>
              <div className="space-y-3">
                {project.artifacts!.map((artifact: Artifact, i: number) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-bg-secondary border border-border-subtle rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-caption font-mono text-text-disabled uppercase tracking-wider min-w-[80px]">
                        {artifactTypeIcons[artifact.type] || artifact.type}
                      </span>
                      <span className="text-body-sm text-text-primary">{artifact.label}</span>
                    </div>
                    {artifact.url ? (
                      <a
                        href={artifact.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-caption font-semibold text-accent-primary hover:text-[#85CC00] transition-colors"
                      >
                        View
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    ) : (
                      <span className={`text-caption font-semibold ${
                        artifact.proofStatus === "pending" ? "text-text-disabled" :
                        artifact.proofStatus === "private" ? "text-text-disabled" :
                        "text-text-secondary"
                      }`}>
                        {artifact.proofStatus === "pending" ? "Pending" :
                         artifact.proofStatus === "private" ? "Private" :
                         "Available"}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {hasLessons && (
            <section id="lessons-learned" className="scroll-mt-24 border-b border-border-subtle/50 pb-8">
              <h2 className="text-heading-sm font-semibold text-text-primary mb-4">Lessons Learned</h2>
              <p className="text-body-md text-text-secondary leading-relaxed max-w-3xl">
                {project.lessonsLearned}
              </p>
            </section>
          )}

          {hasLimitations && (
            <section id="known-limitations" className="scroll-mt-24 border-b border-border-subtle/50 pb-8">
              <h2 className="text-heading-sm font-semibold text-text-primary mb-4">Known Limitations</h2>
              <p className="text-body-md text-text-secondary leading-relaxed max-w-3xl">
                {project.knownLimitations}
              </p>
            </section>
          )}

          {hasNextWork && (
            <section id="next-work" className="scroll-mt-24 pb-8">
              <h2 className="text-heading-sm font-semibold text-text-primary mb-4">Next Work</h2>
              <p className="text-body-md text-text-secondary leading-relaxed max-w-3xl">
                {project.nextWork}
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

const domainColors: Record<Project["domain"], string> = {
  FPGA: "text-accent-fpga bg-accent-fpga/20",
  RTL: "text-accent-fpga bg-accent-fpga/20",
  Embedded: "text-accent-embedded bg-accent-embedded/20",
  "Edge AI": "text-accent-ai bg-accent-ai/20",
  Robotics: "text-accent-robotics bg-accent-robotics/20",
  Research: "text-accent-research bg-accent-research/20",
};

const proofStatusColors: Record<string, string> = {
  verified: "text-accent-primary bg-accent-primary/20 border-accent-primary/30",
  partial: "text-[#FFB800] bg-[#FFB800]/20 border-[#FFB800]/30",
  pending: "text-text-disabled bg-bg-tertiary border-border-subtle",
  private: "text-text-disabled bg-bg-tertiary border-border-subtle",
};

const artifactTypeIcons: Record<string, string> = {
  repo: "Repository",
  code: "Source Code",
  waveform: "Waveform",
  diagram: "Diagram",
  photo: "Photo",
  log: "Log",
  report: "Report",
  demo: "Demo",
};

const coreSections: { id: string; title: string; key: keyof Pick<Project, 'problem' | 'systemContext' | 'technicalContribution' | 'architecture' | 'constraints' | 'implementation' | 'validation' | 'outcome'> }[] = [
  { id: "problem", title: "Problem", key: "problem" },
  { id: "system-context", title: "System Context", key: "systemContext" },
  { id: "technical-contribution", title: "Technical Contribution", key: "technicalContribution" },
  { id: "architecture", title: "Architecture", key: "architecture" },
  { id: "constraints", title: "Constraints", key: "constraints" },
  { id: "implementation", title: "Implementation", key: "implementation" },
  { id: "validation", title: "Validation", key: "validation" },
  { id: "outcome", title: "Outcome", key: "outcome" },
];