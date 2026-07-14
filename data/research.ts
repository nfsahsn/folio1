export interface ResearchNote {
  id: string;
  slug: string;
  title: string;
  question: string;
  domain: string;
  date: string;
  status: "completed" | "active" | "planned";
  motivation?: string;
  technicalBackground?: string;
  experiment?: string;
  findings?: string;
  implications?: string;
  nextDirection?: string;
}

export const researchNotes: ResearchNote[] = [
  {
    id: "1",
    slug: "fpga-open-source-toolchain-evaluation",
    title: "Open-Source FPGA Toolchain Evaluation",
    question: "Can open-source tools achieve timing parity with commercial FPGA synthesis?",
    domain: "FPGA",
    date: "2024-08",
    status: "completed",
    motivation: "Commercial FPGA toolchains are expensive, platform-locked, and opaque. Open-source alternatives (Yosys, nextpnr, OpenFPGA) promise vendor-neutral flows but historically lag in timing optimization.",
    technicalBackground: "FPGA synthesis and place-and-route algorithms. Commercial tools (Vivado, Quartus) vs. open-source stack (Yosys + nextpnr + VPR). Timing-driven placement and routing challenges.",
    experiment: "Implemented identical RISC-V pipeline designs targeting Xilinx Artix-7 using both Vivado and Yosys+nextpnr flows. Measured max frequency, LUT utilization, and routing congestion across 50+ design variants.",
    findings: "Open-source flow achieves 85-92% of commercial timing performance on average. Gap narrows for designs with <50% utilization. Critical path optimization requires manual floorplanning in open-source flow.",
    implications: "Open-source toolchains viable for prototyping and mid-complexity designs. Commercial tools still required for high-utilization, timing-critical production designs. Contributing timing-driven improvements to nextpnr could close the gap.",
    nextDirection: "Investigate ML-guided placement in nextpnr. Explore open-source formal verification integration.",
  },
  {
    id: "2",
    slug: "edge-ai-quantization-strategies",
    title: "Quantization Strategies for Edge AI",
    question: "What are the optimal quantization levels for ESP32-CAM object detection?",
    domain: "Edge AI",
    date: "2024-06",
    status: "completed",
    motivation: "Deploying vision models on microcontrollers requires aggressive quantization. INT8 is standard but accuracy drops significantly for detection tasks. Mixed-precision and per-channel quantization may offer better trade-offs.",
    technicalBackground: "Post-training quantization (PTQ) vs. quantization-aware training (QAT). INT8 symmetric/asymmetric, per-tensor/per-channel. TFLite Micro operator support. ESP32-CAM memory constraints (520KB SRAM).",
    experiment: "Quantized YOLOv5n to INT8 (per-tensor, per-channel), INT4, and mixed INT8/FP16. Evaluated on COCO subset and custom dataset. Measured mAP@0.5, inference latency, model size, and RAM usage on ESP32-CAM.",
    findings: "Per-channel INT8: 87% mAP (vs 89% FP32), 224KB model, 134ms latency. INT4: 72% mAP, 118KB model. Mixed INT8/FP16: 88% mAP, 280KB model. Per-channel INT8 offers best accuracy/size trade-off.",
    implications: "Per-channel quantization critical for detection heads. INT4 viable only for classification, not detection. ESP32-S3 with PSRAM enables larger models without INT4 degradation.",
    nextDirection: "Explore QAT with learned quantization parameters. Investigate sparsity-aware quantization for further compression.",
  },
  {
    id: "3",
    slug: "risc-v-pipeline-optimization",
    title: "RISC-V Pipeline Optimization Techniques",
    question: "How to minimize structural hazards in a 5-stage FPGA implementation?",
    domain: "Research",
    date: "2024-04",
    status: "active",
    motivation: "Classic 5-stage RISC-V pipelines suffer from structural hazards (memory access conflicts, register file port contention) that limit IPC. FPGA resource constraints make traditional solutions (multi-port register files, split caches) expensive.",
    technicalBackground: "Pipeline hazards: structural, data, control. Forwarding/bypassing for data hazards. Branch prediction for control. Structural hazards require resource duplication or arbitration. FPGA block RAM vs. distributed RAM trade-offs.",
    experiment: "Implemented 5 pipeline variants: (1) baseline single-port RAM, (2) dual-port register file, (3) split I/D cache, (4) instruction prefetch buffer, (5) out-of-order commit with reorder buffer. Synthesized on Artix-7, measured max frequency, LUT/BRAM usage, IPC on Dhrystone/CoreMark.",
    findings: "Dual-port register file: +15% IPC, +22% LUTs. Split cache: +12% IPC, +35% BRAM. Prefetch buffer: +8% IPC, minimal overhead. OoO commit: +25% IPC, 3× logic. Best ROI: prefetch buffer + selective dual-port RF for writeback stage.",
    implications: "Targeted resource duplication beats full OoO for embedded FPGA. Prefetch buffer is low-cost win. Register file port pressure concentrated in WB stage.",
    nextDirection: "Explore banked register files with compiler-guided allocation. Investigate compressed instruction fetch (RISC-V C extension) for prefetch efficiency.",
  },
];

export function getResearchNoteBySlug(slug: string): ResearchNote | undefined {
  return researchNotes.find((n) => n.slug === slug);
}

export function getResearchNotesByDomain(domain: string): ResearchNote[] {
  return researchNotes.filter((n) => n.domain === domain);
}