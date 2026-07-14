export interface LabInitiative {
  title: string;
  description: string;
  domain: string;
  status: "active" | "exploring" | "paused";
  lastUpdated: string;
  repoUrl?: string;
}

export const labInitiatives: LabInitiative[] = [
  {
    title: "Open Hardware FPGA Toolkit",
    description: "Documenting open-source FPGA development workflows for education and rapid prototyping.",
    domain: "FPGA",
    status: "active",
    lastUpdated: "2024-12",
    repoUrl: "https://github.com/nfsahsn/fpga-toolkit",
  },
  {
    title: "Edge AI Benchmark Suite",
    description: "Performance evaluation framework for TinyML models on microcontrollers.",
    domain: "Edge AI",
    status: "active",
    lastUpdated: "2024-11",
    repoUrl: "https://github.com/nfsahsn/edge-ai-benchmark",
  },
  {
    title: "RISC-V Education Resources",
    description: "Open educational materials for understanding processor architecture and implementation.",
    domain: "Research",
    status: "exploring",
    lastUpdated: "2024-09",
  },
];