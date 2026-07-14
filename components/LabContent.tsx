"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/components/ui/motion-variants";
import { labInitiatives } from "@/data/lab";
import Link from "next/link";
import { Tag, TagVariant } from "@/components/ui/Tag";

const domainTagVariant: Record<string, TagVariant> = {
  FPGA: "fpga",
  "Edge AI": "ai",
  Research: "research",
  Embedded: "embedded",
};

export default function LabContent() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
      <div className="lg:col-span-7">
        <p className="text-body-md text-text-secondary mb-6">
          Alpha Science Lab represents my long-term commitment to hardware-software experimentation, open hardware, and research-driven engineering. The lab serves as a platform for technical investigations that span FPGA design, embedded systems, edge AI, and computer architecture.
        </p>
        <p className="text-body-md text-text-secondary mb-8">
          Current focus areas include open-source FPGA toolchains, quantization strategies for edge deployment, and RISC-V processor optimization. Collaboration welcome for serious engineering work.
        </p>

        <motion.div className="space-y-6" variants={staggerContainer} initial="hidden" animate="visible">
          {labInitiatives.map((initiative) => (
            <motion.div key={initiative.title} variants={staggerItem} className="border-l-2 border-accent-primary pl-4">
              <Tag variant={domainTagVariant[initiative.domain] || "primary"}>
                {initiative.domain.toUpperCase()}
              </Tag>
              <h2 className="text-heading-sm font-semibold mb-1 mt-2">{initiative.title}</h2>
              <p className="text-body-sm text-text-secondary">{initiative.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div className="lg:col-span-5" variants={staggerItem} initial="hidden" animate="visible">
        <div className="p-8 bg-bg-secondary border border-border-subtle rounded-xl">
          <h2 className="text-heading-sm font-semibold mb-4">Collaboration Invitation</h2>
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
  );
}
