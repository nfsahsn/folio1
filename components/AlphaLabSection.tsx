"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { labInitiatives } from "@/data/lab";
import { Tag, TagVariant } from "@/components/ui/Tag";
import { staggerContainer, staggerItem } from "@/components/ui/motion-variants";

const domainTagVariant: Record<string, TagVariant> = {
  FPGA: "fpga",
  "Edge AI": "ai",
  Research: "research",
  Embedded: "embedded",
};

const statusColors: Record<string, string> = {
  active: "text-accent-primary",
  exploring: "text-status-warning",
  paused: "text-text-disabled",
};

export default function AlphaLabSection() {
  return (
    <section className="py-24 px-6 bg-bg-primary relative">
      <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
        <div className="w-full h-full" style={{ background: "var(--gradient-glow)" }} />
      </div>
      <div className="max-w-[1200px] mx-auto relative">
        <div className="mb-12">
          <h2 id="lab-heading" className="text-display-md font-semibold mb-4 scroll-mt-24">Alpha Science Lab</h2>
          <p className="text-body-lg text-text-secondary max-w-2xl">
            Research-driven engineering platform — not a company. Supporting technical projects, writing, and open hardware exploration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div className="lg:col-span-7" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p className="text-body-md text-text-secondary mb-6" variants={staggerItem}>
              Alpha Science Lab represents my long-term commitment to hardware-software experimentation, open hardware, and research-driven engineering. The lab serves as a platform for technical investigations that span FPGA design, embedded systems, edge AI, and computer architecture.
            </motion.p>
            <motion.p className="text-body-md text-text-secondary mb-8" variants={staggerItem}>
              Current focus areas include open-source FPGA toolchains, quantization strategies for edge deployment, and RISC-V processor optimization. Collaboration welcome for serious engineering work.
            </motion.p>

            <motion.div className="space-y-4" variants={staggerContainer}>
              {labInitiatives.map((initiative) => (
                <motion.div key={initiative.title} variants={staggerItem} className="border-l-2 border-accent-primary pl-4 hover:bg-bg-secondary/50 hover:border-l-accent-primary transition-all duration-200 rounded-r-lg pr-2 cursor-default">
                  <Tag variant={domainTagVariant[initiative.domain] || "primary"}>
                    {initiative.domain.toUpperCase()}
                  </Tag>
                  <h3 className="text-heading-sm font-semibold mb-1 mt-2">{initiative.title}</h3>
                  <p className="text-body-sm text-text-secondary mb-2">{initiative.description}</p>
                  <div className="flex items-center gap-2 text-caption">
                    <span className={statusColors[initiative.status] || "text-text-tertiary"}>
                      Updated {initiative.lastUpdated}
                    </span>
                    {initiative.repoUrl && (
                      <a href={initiative.repoUrl} target="_blank" rel="noopener noreferrer"
                         className="text-accent-primary hover:underline">
                        View Repo →
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="lg:col-span-5" variants={staggerItem} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="p-8 bg-bg-secondary border border-border-subtle rounded-xl hover:border-border-default transition-all duration-300">
              <h3 className="text-heading-sm font-semibold mb-4">Collaboration Invitation</h3>
              <p className="text-body-sm text-text-secondary mb-6">
                Seeking partnerships in FPGA/RTL design, embedded systems research, and open hardware initiatives.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 text-body-md text-bg-primary bg-accent-primary rounded-lg hover:bg-[#85CC00] transition-all duration-200"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}