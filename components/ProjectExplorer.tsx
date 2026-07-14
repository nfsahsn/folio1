"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectDomain, FeaturedProject, featuredProjects, projects, Project } from "@/data/projects";
import { Tag, TagVariant } from "@/components/ui/Tag";
import { staggerContainer, staggerItem } from "@/components/ui/motion-variants";
import ProjectDetailModal from "@/components/ProjectDetailModal";

interface ProjectExplorerProps {
  projects?: FeaturedProject[];
  isHomepage?: boolean;
  isWorkPage?: boolean;
}

const domainTagVariant: Record<ProjectDomain, TagVariant> = {
  FPGA: "fpga",
  RTL: "fpga",
  Embedded: "embedded",
  "Edge AI": "ai",
  Robotics: "robotics",
  Research: "research",
};

const domainAccentColors: Record<ProjectDomain, string> = {
  FPGA: "var(--accent-fpga)",
  RTL: "var(--accent-fpga)",
  Embedded: "var(--accent-embedded)",
  "Edge AI": "var(--accent-ai)",
  Robotics: "var(--accent-robotics)",
  Research: "var(--accent-research)",
};

export default function ProjectExplorer({ projects: propsProjects = [...featuredProjects].sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999)), isHomepage = false, isWorkPage = false }: ProjectExplorerProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectDomain | "All">("All");
  const [announcement, setAnnouncement] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeFilter === "All"
    ? propsProjects
    : propsProjects.filter(p => p.domain === activeFilter);

  useEffect(() => {
    const count = filteredProjects.length;
    setAnnouncement(
      `Showing ${count} ${activeFilter === "All" ? "" : activeFilter} project${count === 1 ? "" : "s"}.`
    );
  }, [activeFilter, filteredProjects.length]);

  const domains: ProjectDomain[] = ["FPGA", "Embedded", "Edge AI", "Robotics", "Research"];

  const openModal = (slug: string) => {
    const fullProject = projects.find((p) => p.slug === slug) || null;
    setSelectedProject(fullProject);
  };

  return (
    <section className="py-28 px-6 bg-bg-primary relative">
      <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
        <div className="w-full h-full" style={{ background: "var(--gradient-glow)" }} />
      </div>
<div className="max-w-[1200px] mx-auto relative">
        <div className="mb-12">
          {isWorkPage ? (
            <>
              <h1 id="projects-heading" className="text-display-md font-semibold mb-4 scroll-mt-24">
                Flagship Engineering Systems
              </h1>
              <p className="text-body-lg text-text-secondary max-w-2xl">
                Priority-ordered FPGA/RTL, embedded systems, and edge AI case studies.
              </p>
            </>
          ) : (
            <>
              <h2 id="projects-heading" className="text-display-md font-semibold mb-4 scroll-mt-24">
                Flagship Engineering Systems
              </h2>
              <p className="text-body-lg text-text-secondary max-w-2xl">
                Priority-ordered FPGA/RTL, embedded systems, and edge AI case studies.
              </p>
            </>
          )}
        </div>

        {/* Aria-live announcement for screen readers */}
        <div className="sr-only" aria-live="polite" role="status">
          {announcement}
        </div>

        <div className="mb-8 flex flex-wrap gap-3 overflow-x-auto scrollbar-thin scrollbar-thumb-border-subtle scrollbar-track-transparent pb-2 md:pb-0" role="toolbar" aria-label="Project filters">
          <button
            onClick={() => setActiveFilter("All")}
            aria-pressed={activeFilter === "All"}
            className={`px-4 py-2 text-body-sm font-medium rounded-lg transition-all duration-200 cursor-pointer h-10 inline-flex items-center gap-2 flex-shrink-0 ${
              activeFilter === "All"
                ? "bg-accent-primary text-bg-primary"
                : "bg-bg-secondary text-text-secondary hover:text-text-primary border border-border-subtle"
            }`}
          >
            All Projects
            <span className={`px-1.5 py-0.5 rounded-full text-xs ${
              activeFilter === "All" ? "bg-bg-primary/20 text-bg-primary" : "bg-bg-tertiary text-text-tertiary"
            }`}>
              {propsProjects.length}
            </span>
          </button>
          {domains.map((domain) => {
            const count = propsProjects.filter(p => p.domain === domain).length;
            if (count === 0) return null;
            return (
              <button
                key={domain}
                onClick={() => setActiveFilter(domain)}
                aria-pressed={activeFilter === domain}
                className={`px-4 py-2 text-body-sm font-medium rounded-lg transition-all duration-200 cursor-pointer h-10 inline-flex items-center gap-2 flex-shrink-0 ${
                  activeFilter === domain
                    ? "bg-accent-primary text-bg-primary"
                    : "bg-bg-secondary text-text-secondary hover:text-text-primary border border-border-subtle"
                }`}
              >
                {domain}
                <span className={`px-1.5 py-0.5 rounded-full text-xs ${
                  activeFilter === domain ? "bg-bg-primary/20 text-bg-primary" : "bg-bg-tertiary text-text-tertiary"
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          key={activeFilter}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFeatured = index === 0 && isHomepage && filteredProjects.length > 1;
              const colSpan = isFeatured ? "lg:col-span-7" : "lg:col-span-4";
              return (
                <motion.div 
                  key={project.id} 
                  variants={staggerItem} 
                  layout 
                  className={colSpan}
                >
                  <button
                    onClick={() => openModal(project.slug)}
                    className={`group block w-full text-left p-6 bg-bg-secondary border border-border-subtle rounded-xl transition-all duration-300 hover:-translate-y-[2px] hover:border-border-default hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] focus:outline-none focus:ring-2 focus:ring-accent-primary cursor-pointer h-full flex flex-col ${isFeatured ? "md:flex-row md:gap-6" : ""}`}
                  >
{project.thumbnail && (
                        <div className={`relative overflow-hidden rounded-lg mb-4 ${isFeatured ? "md:w-2/5 md:mb-0 aspect-video" : "aspect-video"}`}>
                          <Image
                            src={project.thumbnail}
                            alt={`${project.name} visualization`}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      )}
                    
                    <div className={`flex-1 ${isFeatured ? "md:w-3/5" : ""}`}>
                      <div className="mb-4 flex items-start justify-between">
                        <h3 className={`font-semibold text-text-primary group-hover:text-accent-primary transition-colors ${isFeatured ? "text-heading-md" : "text-heading-sm"}`}>
                          {project.name}
                        </h3>
                        <Tag variant={domainTagVariant[project.domain]}>
                          {project.domain.toUpperCase()}
                        </Tag>
                      </div>

                      {project.summaryMetric && (
                        <div className="mb-3 inline-block">
                          <span className="text-heading-md font-semibold font-mono" style={{ color: domainAccentColors[project.domain] }}>
                            {project.summaryMetric.value}
                          </span>
                          <span className="text-caption text-text-secondary ml-1.5">
                            {project.summaryMetric.label}
                          </span>
                        </div>
                      )}

                      <p className="text-body-sm text-text-secondary mb-4 line-clamp-2">{project.problem}</p>

                      <p className="text-body-sm text-text-secondary mb-6 line-clamp-2">
                        {project.technicalContribution}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tools.slice(0, 4).map((tool) => (
                          <span key={tool} className="text-caption text-text-tertiary bg-bg-tertiary px-2 py-1 rounded">
                            {tool}
                          </span>
                        ))}
                        {project.tools.length > 4 && (
                          <span className="text-caption text-text-tertiary bg-bg-tertiary px-2 py-1 rounded">
                            +{project.tools.length - 4} more
                          </span>
                        )}
                      </div>

                      <div className="relative h-0.5 bg-bg-tertiary rounded overflow-hidden">
                        <div className="absolute inset-y-0 left-0 w-full rounded" style={{ backgroundColor: domainAccentColors[project.domain] as string }} />
                        <div className="absolute inset-y-0 left-0 w-0 rounded transition-all duration-300 group-hover:w-full" style={{ backgroundColor: "var(--accent-primary)" }} />
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <ProjectDetailModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}