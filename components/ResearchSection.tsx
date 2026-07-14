"use client";

import { motion } from "framer-motion";
import { researchNotes } from "@/data/research";
import { Tag, TagVariant } from "@/components/ui/Tag";
import { staggerContainer, staggerItem } from "@/components/ui/motion-variants";

const domainTagVariant: Record<string, TagVariant> = {
  FPGA: "fpga",
  "Edge AI": "ai",
  Research: "research",
  Embedded: "embedded",
};

export default function ResearchSection() {
  const activeNotes = researchNotes.filter((n) => n.status !== "completed");
  const completedNotes = researchNotes.filter((n) => n.status === "completed");

  return (
    <section className="py-28 px-6 bg-bg-secondary">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-12">
          <h2 id="research-heading" className="text-display-md font-semibold mb-4 scroll-mt-24">Research Direction</h2>
          <p className="text-body-lg text-text-secondary max-w-2xl">
            Active technical investigations at the intersection of hardware design, embedded systems, and edge intelligence.
          </p>
        </div>

        {activeNotes.length > 0 && (
          <>
            <h3 className="text-heading-sm font-semibold text-text-primary mb-6">Active Investigations</h3>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {activeNotes.map((note) => (
                <motion.div key={note.id} variants={staggerItem}>
                  <a
                    href={`/research/${note.slug}`}
                    className="group block p-6 bg-bg-primary border-l-4 rounded-r-xl transition-all duration-300 hover:shadow-lg"
                    style={{ borderLeftColor: "var(--accent-research)" }}
                  >
                    <div className="mb-4 flex items-center gap-2 flex-wrap">
                      <Tag variant={domainTagVariant[note.domain] || "primary"}>
                        {note.domain.toUpperCase()}
                      </Tag>
                      <span className="inline-flex items-center text-caption font-semibold px-2 py-0.5 rounded border border-accent-primary/30 bg-accent-primary/20 text-accent-primary uppercase tracking-wider">
                        {note.status}
                      </span>
                    </div>
                    <h3 className="text-heading-sm font-semibold mb-2 group-hover:text-accent-primary transition-colors">{note.title}</h3>
                    <p className="text-body-sm text-text-secondary mb-2">{note.question}</p>
                    {note.implications && (
                      <p className="text-body-sm text-text-primary line-clamp-2 mt-2 font-medium">
                        {note.implications}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-4">
                      <time className="text-caption text-text-tertiary" dateTime={note.date}>
                        {new Date(note.date).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                      </time>
                      <span className="text-caption text-accent-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1">
                        Read
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </div>
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </>
        )}

        {completedNotes.length > 0 && (
          <>
            <h3 className="text-heading-sm font-semibold text-text-primary mb-6">Completed Studies</h3>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {completedNotes.map((note) => (
                <motion.div key={note.id} variants={staggerItem}>
                  <a
                    href={`/research/${note.slug}`}
                    className="group block p-6 bg-bg-primary border-l-4 rounded-r-xl transition-all duration-300 hover:shadow-lg"
                    style={{ borderLeftColor: "var(--accent-research)" }}
                  >
                    <div className="mb-4 flex items-center gap-2 flex-wrap">
                      <Tag variant={domainTagVariant[note.domain] || "primary"}>
                        {note.domain.toUpperCase()}
                      </Tag>
                      <span className="inline-flex items-center text-caption font-semibold px-2 py-0.5 rounded border border-border-subtle bg-bg-tertiary text-text-secondary uppercase tracking-wider">
                        {note.status}
                      </span>
                    </div>
                    <h3 className="text-heading-sm font-semibold mb-2 group-hover:text-accent-primary transition-colors">{note.title}</h3>
                    <p className="text-body-sm text-text-secondary mb-2">{note.question}</p>
                    {note.implications && (
                      <p className="text-body-sm text-text-primary line-clamp-2 mt-2 font-medium">
                        {note.implications}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-4">
                      <time className="text-caption text-text-tertiary" dateTime={note.date}>
                        {new Date(note.date).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                      </time>
                      <span className="text-caption text-accent-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1">
                        Read
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    </div>
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </>
        )}

        <div className="mt-12">
          <a href="/research" className="inline-flex items-center gap-1.5 text-body-md text-accent-primary hover:underline group">
            View all research notes
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-0.5 transition-transform duration-200">
              <path d="M1 7H13M13 7L8 2M13 7L8 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}