"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/components/ui/motion-variants";

interface Domain {
  name: string;
  accent: string;
  accentMuted: string;
  description: string;
  metrics: string[];
}

const domains: Domain[] = [
  {
    name: "FPGA / RTL",
    accent: "var(--accent-fpga)",
    accentMuted: "rgba(0, 180, 216, 0.15)",
    description: "Digital logic design, hardware description languages, timing closure, and hardware architecture on Xilinx and Intel FPGA platforms.",
    metrics: ["5+ projects", "100MHz+ timing closure"],
  },
  {
    name: "Embedded Systems",
    accent: "var(--accent-embedded)",
    accentMuted: "rgba(255, 107, 53, 0.15)",
    description: "Firmware development, RTOS, sensor interfaces, and low-level hardware control on ESP32, STM32, and custom MCU platforms.",
    metrics: ["6-DOF control", "OTA infrastructure"],
  },
  {
    name: "Edge AI",
    accent: "var(--accent-ai)",
    accentMuted: "rgba(123, 97, 255, 0.15)",
    description: "TinyML model deployment, quantization, and inference optimization for microcontrollers and edge accelerators.",
    metrics: ["&lt;150ms latency", "INT8 quantization"],
  },
  {
    name: "Robotics",
    accent: "var(--accent-robotics)",
    accentMuted: "rgba(0, 200, 83, 0.15)",
    description: "Real-time control systems, inverse kinematics, trajectory planning, and servo control for multi-DOF robotic manipulators.",
    metrics: ["1kHz loop", "IK solvers"],
  },
  {
    name: "Research",
    accent: "var(--accent-research)",
    accentMuted: "rgba(255, 184, 0, 0.15)",
    description: "Open hardware toolchains, RISC-V architecture exploration, and computer architecture optimization for FPGA implementation.",
    metrics: ["OpenFPGA", "ISA design"],
  },
];

function DomainIcon({ domain, accent }: { domain: string; accent: string }) {
  const icons: Record<string, React.ReactElement> = {
    "FPGA / RTL": (
      <svg viewBox="0 0 48 48" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="4" width="40" height="40" rx="6" stroke="currentColor" fill="none" />
        <path d="M14 24h8M26 24h8M20 14v8M20 26v8" stroke="currentColor" />
        <circle cx="18" cy="18" r="2" fill="currentColor" />
        <circle cx="30" cy="18" r="2" fill="currentColor" />
        <circle cx="18" cy="30" r="2" fill="currentColor" />
        <circle cx="30" cy="30" r="2" fill="currentColor" />
      </svg>
    ),
    "Embedded Systems": (
      <svg viewBox="0 0 48 48" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="6" y="10" width="36" height="28" rx="3" stroke="currentColor" />
        <path d="M12 22h24M6 16h36M6 28h36" stroke="currentColor" />
        <circle cx="24" cy="22" r="3" fill="currentColor" />
      </svg>
    ),
    "Edge AI": (
      <svg viewBox="0 0 48 48" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 4l6 16h16l-12 9 4 16-14-10-14 10 4-16-12-9h16z" fill="none" />
      </svg>
    ),
    "Robotics": (
      <svg viewBox="0 0 48 48" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 4v8M24 40v-8M4 24h8M40 24h-8M12 12l4 4M32 32l-4-4M12 36l4-4M32 16l-4 4" stroke="currentColor" />
        <circle cx="24" cy="24" r="10" stroke="currentColor" />
      </svg>
    ),
    "Research": (
      <svg viewBox="0 0 48 48" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="16" stroke="currentColor" />
        <path d="M24 8v8M24 32v-8M8 24h8M32 24h-8" stroke="currentColor" />
      </svg>
    ),
  };
  return <>{icons[domain] || icons["Research"]}</>;
}

export default function EngineeringDomains() {
  return (
    <section className="pt-20 pb-16 px-6 bg-bg-primary relative" aria-labelledby="domains-heading">
      <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
        <div className="w-full h-full" style={{ background: "var(--gradient-glow)" }} />
      </div>
      <div className="max-w-[1200px] mx-auto relative">
        <div className="mb-12">
          <h2 id="domains-heading" className="text-display-md font-semibold mb-4">
            Engineering Domains
          </h2>
          <p className="text-body-lg text-text-secondary max-w-2xl">
            Five interconnected domains spanning hardware design, embedded firmware, edge intelligence, robotics control, and architectural research.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {domains.slice(0, 2).map((domain) => (
            <motion.div key={domain.name} variants={staggerItem} className="lg:col-span-6">
              <DomainCard domain={domain} large />
            </motion.div>
          ))}
          {domains.slice(2).map((domain) => (
            <motion.div key={domain.name} variants={staggerItem} className="lg:col-span-4">
              <DomainCard domain={domain} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

interface DomainCardProps {
  domain: Domain;
  large?: boolean;
}

function DomainCard({ domain, large = false }: DomainCardProps) {
  return (
    <div
      className="p-6 bg-bg-secondary border border-border-subtle rounded-xl hover:-translate-y-[2px] hover:border-border-default hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-300 h-full flex flex-col"
      style={{
        borderLeft: `4px solid ${domain.accent}`,
      }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: domain.accentMuted, color: domain.accent }}>
          <DomainIcon domain={domain.name} accent={domain.accent} />
        </div>
        <h3 className={`font-semibold ${large ? "text-heading-md" : "text-heading-sm"}`} style={{ color: domain.accent }}>
          {domain.name}
        </h3>
      </div>
      <p className="text-body-sm text-text-secondary mb-4 flex-1">{domain.description}</p>
      <div className="flex flex-wrap gap-2">
        {domain.metrics.map((metric) => (
          <span
            key={metric}
            className="px-2 py-1 text-caption font-medium rounded"
            style={{
              backgroundColor: domain.accentMuted,
              color: domain.accent,
            }}
          >
            {metric}
          </span>
        ))}
      </div>
    </div>
  );
}