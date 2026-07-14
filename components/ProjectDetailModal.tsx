"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project, ProjectDomain, Artifact, Metric } from "@/data/projects";
import Link from "next/link";

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const domainColors: Record<ProjectDomain, string> = {
  FPGA: "var(--accent-fpga)",
  RTL: "var(--accent-fpga)",
  Embedded: "var(--accent-embedded)",
  "Edge AI": "var(--accent-ai)",
  Robotics: "var(--accent-robotics)",
  Research: "var(--accent-research)",
};

const domainBgColors: Record<ProjectDomain, string> = {
  FPGA: "rgba(0, 180, 216, 0.15)",
  RTL: "rgba(0, 180, 216, 0.15)",
  Embedded: "rgba(255, 107, 53, 0.15)",
  "Edge AI": "rgba(123, 97, 255, 0.15)",
  Robotics: "rgba(0, 200, 83, 0.15)",
  Research: "rgba(255, 184, 0, 0.15)",
};

const proofStatusColors: Record<string, string> = {
  verified: "text-accent-primary bg-accent-primary/20 border-accent-primary/30",
  partial: "text-[#FFB800] bg-[#FFB800]/20 border-[#FFB800]/30",
  pending: "text-text-disabled bg-bg-tertiary border-border-subtle",
  private: "text-text-disabled bg-bg-tertiary border-border-subtle",
};

const artifactLabels: Record<string, string> = {
  repo: "Repository",
  code: "Source Code",
  waveform: "Waveform",
  diagram: "Diagram",
  photo: "Photo",
  log: "Log",
  report: "Report",
  demo: "Demo",
};

const sections: { id: string; title: string; key: keyof Pick<Project, "problem" | "systemContext" | "technicalContribution" | "architecture" | "constraints" | "implementation" | "validation" | "outcome">; icon: string }[] = [
  { id: "problem", title: "Problem", key: "problem", icon: "01" },
  { id: "system-context", title: "System Context", key: "systemContext", icon: "02" },
  { id: "technical-contribution", title: "Technical Contribution", key: "technicalContribution", icon: "03" },
  { id: "architecture", title: "Architecture", key: "architecture", icon: "04" },
  { id: "constraints", title: "Constraints", key: "constraints", icon: "05" },
  { id: "implementation", title: "Implementation", key: "implementation", icon: "06" },
  { id: "validation", title: "Validation", key: "validation", icon: "07" },
  { id: "outcome", title: "Outcome", key: "outcome", icon: "08" },
];

export default function ProjectDetailModal({ project, isOpen, onClose }: ProjectDetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex="0"], input, textarea, select'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
      requestAnimationFrame(() => modalRef.current?.focus());
    } else {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      previousActiveElement.current?.focus();
    }
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 lg:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-labelledby="modal-project-title"
              aria-modal="true"
              tabIndex={-1}
              className="w-full max-h-[92vh] md:max-h-[85vh] bg-bg-primary border border-border-default md:rounded-xl overflow-hidden flex flex-col outline-none"
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ borderTopLeftRadius: "16px", borderTopRightRadius: "16px" }}
            >
              <header className="flex-shrink-0 flex items-start justify-between gap-4 p-5 md:p-6 border-b border-border-subtle bg-bg-secondary">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 text-overline font-semibold rounded"
                      style={{ backgroundColor: domainBgColors[project.domain], color: domainColors[project.domain] }}
                    >
                      {project.domain.toUpperCase()}
                    </span>
                    <span className="inline-flex items-center text-caption font-semibold px-2 py-0.5 rounded border border-border-subtle bg-bg-tertiary text-text-secondary uppercase tracking-wider">
                      {project.status}
                    </span>
                    <span className={`inline-flex items-center text-caption font-semibold px-2 py-0.5 rounded border uppercase tracking-wider ${proofStatusColors[project.proofStatus]}`}>
                      {project.proofStatus === "verified" ? "Verified" :
                       project.proofStatus === "partial" ? "Partial" :
                       project.proofStatus === "pending" ? "Pending" : "Private"}
                    </span>
                    <span className="text-caption text-text-tertiary font-mono">CASE STUDY</span>
                  </div>
                  <h2 id="modal-project-title" className="text-heading-lg md:text-heading-xl font-semibold text-text-primary leading-tight">
                    {project.name}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-all duration-150 cursor-pointer"
                  aria-label="Close project detail"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </header>

              <div className="flex-1 overflow-y-auto overscroll-contain">
                <div className="p-5 md:p-8 lg:p-10">
                  <div className="max-w-3xl space-y-0">
                    {sections.map((section, i) => (
                      <motion.div
                        key={section.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.06, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        className="group"
                      >
                        <div className="flex gap-4 md:gap-6 py-6 border-b border-border-subtle last:border-b-0">
                          <span className="flex-shrink-0 font-mono text-caption text-text-disabled font-bold mt-1 w-6 text-right">
                            {section.icon}
                          </span>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-heading-sm font-semibold text-text-primary mb-2">
                              {section.title}
                            </h3>
                            <p className="text-body-md text-text-secondary leading-relaxed">
                              {project[section.key]}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    {project.tools.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + sections.length * 0.06, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        className="pt-6"
                      >
                        <div className="flex gap-4 md:gap-6">
                          <span className="flex-shrink-0 font-mono text-caption text-text-disabled font-bold mt-1 w-6 text-right">
                            {String(sections.length + 1).padStart(2, "0")}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-heading-sm font-semibold text-text-primary mb-3">Tools & Platforms</h3>
                            <div className="flex flex-wrap gap-2">
                              {project.tools.map((tool) => (
                                <span key={tool} className="px-3 py-1.5 text-body-sm text-text-secondary bg-bg-tertiary border border-border-subtle rounded-lg font-mono">
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {project.metrics && project.metrics.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + (sections.length + 1) * 0.06, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        className="pt-6"
                      >
                        <div className="flex gap-4 md:gap-6">
                          <span className="flex-shrink-0 font-mono text-caption text-text-disabled font-bold mt-1 w-6 text-right">
                            {String(sections.length + 2).padStart(2, "0")}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-heading-sm font-semibold text-text-primary mb-3">Metrics</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {project.metrics.map((metric: Metric, i: number) => (
                                <div key={i} className="p-3 bg-bg-tertiary border border-border-subtle rounded-lg">
                                  <div className="text-heading-sm font-semibold text-accent-primary font-mono">{metric.value}</div>
                                  <div className="text-caption text-text-secondary mt-0.5">{metric.label}</div>
                                  {metric.context && <div className="text-caption text-text-disabled mt-0.5">{metric.context}</div>}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {project.artifacts && project.artifacts.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + (sections.length + 2) * 0.06, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        className="pt-6"
                      >
                        <div className="flex gap-4 md:gap-6">
                          <span className="flex-shrink-0 font-mono text-caption text-text-disabled font-bold mt-1 w-6 text-right">
                            {String(sections.length + 3).padStart(2, "0")}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-heading-sm font-semibold text-text-primary mb-3">Artifacts & Evidence</h3>
                            <div className="space-y-2">
                              {project.artifacts.map((artifact: Artifact, i: number) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-bg-tertiary border border-border-subtle rounded-lg">
                                  <div className="flex items-center gap-3">
                                    <span className="text-caption font-mono text-text-disabled uppercase tracking-wider min-w-[80px]">
                                      {artifactLabels[artifact.type] || artifact.type}
                                    </span>
                                    <span className="text-body-sm text-text-primary">{artifact.label}</span>
                                  </div>
                                  {artifact.url ? (
                                    <a href={artifact.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-caption font-semibold text-accent-primary hover:text-[#85CC00] transition-colors">
                                      View
                                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                      </svg>
                                    </a>
                                  ) : (
                                    <span className={`text-caption font-semibold ${
                                      artifact.proofStatus === "pending" ? "text-text-disabled" :
                                      artifact.proofStatus === "private" ? "text-text-disabled" : "text-text-secondary"
                                    }`}>
                                      {artifact.proofStatus === "pending" ? "Pending" :
                                       artifact.proofStatus === "private" ? "Private" : "Available"}
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {project.lessonsLearned && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + (sections.length + 3) * 0.06, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        className="pt-6"
                      >
                        <div className="flex gap-4 md:gap-6">
                          <span className="flex-shrink-0 font-mono text-caption text-text-disabled font-bold mt-1 w-6 text-right">
                            {String(sections.length + 4).padStart(2, "0")}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-heading-sm font-semibold text-text-primary mb-2">Lessons Learned</h3>
                            <p className="text-body-md text-text-secondary leading-relaxed">{project.lessonsLearned}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {project.knownLimitations && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + (sections.length + 4) * 0.06, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        className="pt-6"
                      >
                        <div className="flex gap-4 md:gap-6">
                          <span className="flex-shrink-0 font-mono text-caption text-text-disabled font-bold mt-1 w-6 text-right">
                            {String(sections.length + 5).padStart(2, "0")}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-heading-sm font-semibold text-text-primary mb-2">Known Limitations</h3>
                            <p className="text-body-md text-text-secondary leading-relaxed">{project.knownLimitations}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {project.nextWork && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + (sections.length + 5) * 0.06, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                        className="pt-6"
                      >
                        <div className="flex gap-4 md:gap-6">
                          <span className="flex-shrink-0 font-mono text-caption text-text-disabled font-bold mt-1 w-6 text-right">
                            {String(sections.length + 6).padStart(2, "0")}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-heading-sm font-semibold text-text-primary mb-2">Next Work</h3>
                            <p className="text-body-md text-text-secondary leading-relaxed">{project.nextWork}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>

              <footer className="flex-shrink-0 p-5 md:p-6 border-t border-border-subtle bg-bg-secondary">
                <div className="flex items-center justify-between gap-4">
                  <div className="text-caption text-text-tertiary hidden sm:block">
                    Press <kbd className="px-1.5 py-0.5 bg-bg-tertiary border border-border-subtle rounded text-text-secondary font-mono">ESC</kbd> to close
                  </div>
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 text-body-sm font-semibold text-bg-primary bg-accent-primary rounded-lg hover:bg-[#85CC00] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-primary/20"
                  >
                    View Full Case Study
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1 7H13M13 7L8 2M13 7L8 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </footer>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
