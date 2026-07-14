"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { staggerContainer, staggerItem, fastStaggerItem } from "@/components/ui/motion-variants";

interface SkillItem {
  name: string;
  evidenceType: "Project" | "Artifact" | "Research" | "Toolchain";
  projectSlug: string;
}

interface Layer {
  name: string;
  description: string;
  skills: SkillItem[];
  accent: string;
  accentMuted: string;
}

const layers: Layer[] = [
  {
    name: "Digital Logic & Architecture",
    description: "FPGA architecture, RTL design, processor design, timing-aware implementation, and hardware verification.",
    accent: "var(--accent-fpga)",
    accentMuted: "rgba(0, 180, 216, 0.15)",
    skills: [
      { name: "Verilog / SystemVerilog", evidenceType: "Project", projectSlug: "fpga-risc-v-pipeline" },
      { name: "FPGA Architecture (Xilinx/Intel)", evidenceType: "Project", projectSlug: "fpga-risc-v-pipeline" },
      { name: "Timing Analysis & Closure", evidenceType: "Project", projectSlug: "fpga-risc-v-pipeline" },
      { name: "RISC-V ISA & Extensions", evidenceType: "Project", projectSlug: "fpga-risc-v-pipeline" },
      { name: "Pipeline Design (5-stage+)", evidenceType: "Project", projectSlug: "fpga-risc-v-pipeline" },
    ],
  },
  {
    name: "Embedded Control & Robotics",
    description: "Firmware development, RTOS, real-time control, inverse kinematics, and servo systems.",
    accent: "var(--accent-embedded)",
    accentMuted: "rgba(255, 107, 53, 0.15)",
    skills: [
      { name: "ESP-IDF / FreeRTOS", evidenceType: "Project", projectSlug: "esp32-robotic-arm-controller" },
      { name: "C / C++ (Embedded)", evidenceType: "Project", projectSlug: "esp32-robotic-arm-controller" },
      { name: "Peripheral Interfaces (UART/SPI/I2C)", evidenceType: "Project", projectSlug: "esp32-robotic-arm-controller" },
      { name: "Inverse Kinematics", evidenceType: "Project", projectSlug: "esp32-robotic-arm-controller" },
      { name: "Real-time Control (1kHz+)", evidenceType: "Project", projectSlug: "esp32-robotic-arm-controller" },
    ],
  },
  {
    name: "Intelligent Edge & Research",
    description: "Edge AI deployment, model quantization, open hardware toolchains, and technical documentation.",
    accent: "var(--accent-ai)",
    accentMuted: "rgba(123, 97, 255, 0.15)",
    skills: [
      { name: "TensorFlow Lite / TF Micro", evidenceType: "Project", projectSlug: "edge-ai-object-detection" },
      { name: "Model Quantization (INT8/FP16)", evidenceType: "Project", projectSlug: "edge-ai-object-detection" },
      { name: "TinyML Inference", evidenceType: "Project", projectSlug: "edge-ai-object-detection" },
      { name: "Open Hardware Toolchains", evidenceType: "Toolchain", projectSlug: "fpga-risc-v-pipeline" },
      { name: "Technical Writing & Documentation", evidenceType: "Project", projectSlug: "fpga-risc-v-pipeline" },
    ],
  },
];

export default function CapabilityMatrix() {
  const [expandedLayers, setExpandedLayers] = useState<Set<number>>(new Set());

  const toggleLayer = (index: number) => {
    setExpandedLayers((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section className="py-24 px-6 bg-bg-secondary" aria-labelledby="capability-heading">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-12">
          <h2 id="capability-heading" className="text-display-md font-semibold mb-4 scroll-mt-24">
            Engineering Capabilities
          </h2>
          <p className="text-body-lg text-text-secondary max-w-2xl">
            Evidence-based capabilities linked to project work and technical artifacts. No self-rated scores — each capability points to a case study.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {layers.map((layer, layerIndex) => {
            const isExpanded = expandedLayers.has(layerIndex);
            return (
<motion.div key={layer.name} variants={staggerItem} className="lg:col-span-1">
                <div className="border-l-4 pl-4 mb-4" style={{ borderColor: layer.accent }}>
                  <h3 className="text-heading-sm font-semibold mb-2" style={{ color: layer.accent }}>
                    {layer.name}
                  </h3>
                  <p className="text-body-sm text-text-secondary">{layer.description}</p>
                </div>

                <div className="hidden md:block space-y-3">
                  {layer.skills.map((skill) => (
                    <SkillBar key={skill.name} skill={skill} accent={layer.accent} accentMuted={layer.accentMuted} />
                  ))}
                </div>

                <div className="md:hidden">
                  <button
                    onClick={() => toggleLayer(layerIndex)}
                    className="flex items-center justify-between w-full p-3 text-body-sm font-medium text-text-secondary bg-bg-primary border border-border-subtle rounded-lg hover:border-border-default transition-all duration-200 cursor-pointer min-h-[44px]"
                    aria-expanded={isExpanded}
                  >
                    <span>{layer.skills.length} skills</span>
                    <ChevronIcon open={isExpanded} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-2 pt-2">
                          {layer.skills.map((skill, skillIndex) => (
                            <motion.div key={skill.name} variants={fastStaggerItem} custom={skillIndex}>
                              <Link
                                href={`/work/${skill.projectSlug}`}
                                className="group flex items-center justify-between p-3.5 bg-bg-primary border border-border-subtle rounded-lg hover:border-border-default hover:bg-bg-tertiary transition-all duration-200 min-h-[44px]"
                              >
                                <span className="text-body-sm text-text-primary group-hover:text-accent-primary transition-colors">
                                  {skill.name}
                                </span>
                                <span className="text-caption font-mono text-text-disabled uppercase tracking-wider">
                                  {skill.evidenceType}
                                </span>
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.2, ease: [0, 0, 0.58, 1] }}
      aria-hidden="true"
    >
      <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
}

interface SkillBarProps {
  skill: SkillItem;
  accent: string;
  accentMuted: string;
}

function SkillBar({ skill, accent }: SkillBarProps) {
  return (
    <Link
      href={`/work/${skill.projectSlug}`}
      className="block group"
    >
      <div className="h-1.5 bg-bg-tertiary rounded-full overflow-hidden mb-1.5">
        <div className="h-full w-0 group-hover:w-full transition-all duration-300 rounded-full" style={{ backgroundColor: accent }} />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-body-sm text-text-primary group-hover:text-[color:var(--accent-primary)] transition-colors truncate">
          {skill.name}
        </span>
        <span className="text-overline font-mono text-text-disabled uppercase tracking-wider">
          {skill.evidenceType}
        </span>
      </div>
    </Link>
  );
}