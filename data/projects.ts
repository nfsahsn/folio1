export type ProjectDomain = "FPGA" | "RTL" | "Embedded" | "Edge AI" | "Robotics" | "Research";

export type ArtifactType = "code" | "waveform" | "diagram" | "photo" | "log" | "report" | "repo" | "demo";

export type ProofStatus = "verified" | "partial" | "pending" | "private";

export interface Metric {
  label: string;
  value: string;
  context?: string;
}

export interface Artifact {
  type: ArtifactType;
  url?: string;
  label: string;
  proofStatus: ProofStatus;
}

export interface Project {
   id: string;
   slug: string;
   name: string;
   domain: ProjectDomain;
   status: "completed" | "active" | "research" | "template";
   priority: number;
   problem: string;
   systemContext: string;
   technicalContribution: string;
   architecture: string;
   constraints: string;
   implementation: string;
   validation: string;
   outcome: string;
   metrics?: Metric[];
   artifacts?: Artifact[];
   proofStatus: ProofStatus;
   roleFit: ProjectDomain[];
   tools: string[];
   lessonsLearned?: string;
   knownLimitations?: string;
   nextWork?: string;
   summaryMetric?: Metric;
   thumbnail?: string;
   coverImage?: string;
   myContribution?: string;
   teamContribution?: string;
  }

export const projects: Project[] = [
   {
     id: "1",
     slug: "fpga-risc-v-pipeline",
     name: "RISC-V Pipeline Core on Xilinx Artix-7",
     domain: "FPGA",
     status: "completed",
     priority: 1,
     thumbnail: "/images/projects/riscv-pipeline.svg",
     coverImage: "/images/projects/riscv-pipeline.png",
     problem: "Implement a 5-stage pipelined RISC-V processor on FPGA with hazard detection and forwarding units to validate custom instruction extensions.",
    systemContext: "Digital logic design targeting FPGA fabric, interfacing with external memory and GPIO on a Digilent Arty A7 board.",
    technicalContribution: "Designed and implemented a complete 5-stage pipeline (IF, ID, EX, MEM, WB) with full forwarding, hazard detection, and branch prediction. Integrated custom F-extension for floating-point operations.",
    architecture: "Pipelined architecture with 32-bit instruction set, 32-register file, ALU, branch unit, and data memory interface. Forwarding paths connect EX/MEM and MEM/WB outputs to EX inputs.",
    constraints: "Timing closure at 100MHz, <60% LUT utilization, <500mW power consumption, pipelined execution without data hazards.",
    implementation: "Verilog/SystemVerilog RTL with behavioral testbench. Vivado synthesis and implementation. Clock domain crossing handled for asynchronous memory interface.",
    validation: "Simulation-based verification with test cases covering core pipeline states. FPGA implementation tested with benchmark programs.",
    outcome: "Successfully running on hardware. Implemented extensions verified. 58% LUT utilization measured.",
    metrics: [
      { label: "Clock Frequency", value: "100MHz", context: "Timing closure achieved" },
      { label: "LUT Utilization", value: "58%", context: "Under 60% constraint" },
    ],
    summaryMetric: { label: "LUT Utilization", value: "58%", context: "Measured on Artix-7" },
    artifacts: [
      { type: "repo", label: "GitHub Repository", url: "https://github.com/nfsahsn/fpga-risc-v-pipeline", proofStatus: "verified" },
      { type: "diagram", label: "Pipeline Architecture Diagram", url: "/images/projects/riscv-pipeline.svg", proofStatus: "verified" },
    ],
    proofStatus: "verified",
    roleFit: ["FPGA", "RTL", "Embedded"],
    tools: ["Verilog", "SystemVerilog", "Vivado", "RISC-V"],
    lessonsLearned: "Forwarding logic complexity grows quickly with pipeline depth; separating hazard detection from forwarding reduced critical path. Custom instruction encoding requires careful decode-stage planning to avoid timing violations.",
    knownLimitations: "No memory protection or privilege modes implemented. Branch prediction is static (always-not-taken). Floating-point extension uses single-cycle FPU — no pipelined FP operations.",
    nextWork: "Add cache hierarchy, implement RISC-V P-extension for packed SIMD, explore Chisel rewrite for parameterizable pipeline depth.",
    myContribution: "Designed and implemented the 5-stage RISC-V pipeline, forwarding and hazard logic, branch handling, and custom F-extension integration in Verilog/SystemVerilog. Validation used simulation test cases and FPGA benchmark runs.",
    teamContribution: "Not documented in the available evidence.",
  },
  {
id: "2",
     slug: "esp32-robotic-arm-controller",
     name: "ESP32-Based Robotic Arm Controller",
     domain: "Embedded",
     status: "completed",
     priority: 2,
     thumbnail: "/images/projects/esp32-arm.svg",
     coverImage: "/images/projects/esp32-arm.png",
     problem: "Develop a real-time embedded controller for a 6-DOF robotic arm with precise servo control and inverse kinematics computation on ESP32.",
    systemContext: "Firmware running on ESP32-WROOM-32E controlling Dynamixel servos via half-duplex UART with position feedback and trajectory planning.",
    technicalContribution: "Implemented inverse kinematics solver in C++, FreeRTOS task architecture, and real-time servo control with custom communication protocol.",
    architecture: "Multi-task architecture with kinematics task (priority 3), servo control task (priority 2), communication task (priority 1), and monitoring task (priority 0).",
    constraints: "1kHz control loop frequency, <1ms servo response time, <500mA average current draw, real-time position accuracy ±1°.",
    implementation: "ESP-IDF framework with FreeRTOS. Custom inverse kinematics using Jacobian transpose method. DMA-driven UART communication.",
    validation: "Hardware testing with move sequences and accuracy measurements.",
    outcome: "Fully operational robotic arm with trajectory execution demonstrated.",
    metrics: [
      { label: "Position Accuracy", value: "±1°", context: "Measured on hardware" },
      { label: "Control Loop Rate", value: "1kHz", context: "Deterministic timing" },
    ],
    summaryMetric: { label: "Position Accuracy", value: "±1°", context: "Measured on 6-DOF arm" },
    artifacts: [
      { type: "code", label: "Firmware Source", url: "https://github.com/nfsahsn/esp32-robotic-arm-controller", proofStatus: "verified" },
      { type: "diagram", label: "Firmware Architecture", url: "/images/projects/esp32-arm.svg", proofStatus: "verified" },
    ],
    proofStatus: "verified",
    roleFit: ["Embedded", "Robotics", "Edge AI"],
    tools: ["ESP-IDF", "FreeRTOS", "C++", "Dynamixel"],
    lessonsLearned: "Jacobian transpose method is computationally light but converges slower than damped least squares for singular configurations. FreeRTOS task priorities must account for servo communication latency; moving UART to a dedicated task eliminated jitter.",
    knownLimitations: "No collision detection or self-collision avoidance. Inverse kinematics fails near singularities without damping. Trajectory planning is point-to-point only — no continuous path interpolation.",
    nextWork: "Add MoveIt-style motion planning, implement damped least squares IK with singularity robustness, integrate force/torque sensing for compliant control.",
    myContribution: "Implemented the C++ inverse kinematics solver, FreeRTOS task structure, servo-control logic, and UART-based communication path for the ESP32 controller.",
    teamContribution: "Not documented in the available evidence.",
  },
  {
    id: "3",
    slug: "edge-ai-object-detection",
    name: "Edge AI: Real-time Object Detection on ESP32-CAM",
    domain: "Edge AI",
    status: "completed",
    priority: 3,
    problem: "Deploy quantized object detection model on ESP32-CAM for real-time inference with constrained compute and memory resources.",
    systemContext: "TinyML pipeline combining ESP32-CAM camera input, quantized TensorFlow Lite model, and wireless MQTT output for remote monitoring.",
    technicalContribution: "Quantized and optimized YOLOv5 model, implemented camera driver integration, developed inference pipeline with 30fps capture rate.",
    architecture: "Camera capture → JPEG decode → tensor conversion → TFLite inference → bounding box detection → MQTT publish. Model: YOLOv5n quantized to INT8.",
    constraints: "Targeted microcontroller constraints: inference latency under 150ms and model footprint under 250KB.",
    implementation: "TensorFlow Lite for Microcontrollers with ESP32. Model quantized via post-training quantization.",
    validation: "Benchmarked inference latency and model size in lab conditions. Accuracy reporting remains pending until the quantization report is available.",
    outcome: "ESP32-CAM inference pipeline ran in lab testing with approximately 134ms latency and a 224KB INT8 model.",
    metrics: [
      { label: "Inference Latency", value: "~134ms", context: "Lab testing" },
      { label: "Model Size", value: "224KB", context: "Within RAM constraint" },
    ],
    summaryMetric: { label: "Inference Latency", value: "~134ms", context: "ESP32-CAM, INT8 YOLOv5n" },
    artifacts: [
      { type: "code", label: "GitHub code repository", url: "https://github.com/nfsahsn/edge-ai-object-detection", proofStatus: "verified" },
    ],
    proofStatus: "partial",
    roleFit: ["Edge AI", "Embedded", "Research"],
    tools: ["TensorFlow Lite", "ESP32-CAM", "MQTT", "YOLOv5"],
    lessonsLearned: "Post-training INT8 quantization reduced the model footprint to 224KB. Camera decode and tensor conversion remain major latency constraints, and TFLite Micro memory allocation needs explicit debug logging because failures can be hard to diagnose.",
    knownLimitations: "Single-class detection only (person). No tracking across frames. Model trained on COCO — domain shift degrades accuracy on custom backgrounds. MQTT QoS 0 drops packets under Wi-Fi congestion.",
    nextWork: "Add multi-class head, implement ByteTrack for tracking, quantize-aware training for better INT8 accuracy, evaluate ESP32-S3 with vector instructions for 2x throughput.",
    myContribution: "Quantized and optimized a YOLOv5n model for INT8 inference, integrated ESP32-CAM capture, and built the TFLite Micro inference and MQTT output pipeline.",
    teamContribution: "Not documented in the available evidence.",
  },
];

export type FeaturedProject = Omit<Project, 'systemContext' | 'architecture' | 'constraints' | 'implementation' | 'validation' | 'outcome'> & {
   thumbnail?: string;
   coverImage?: string;
 };

export const featuredProjects: FeaturedProject[] = projects.map(({ systemContext, architecture, constraints, implementation, validation, outcome, ...rest }) => rest);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByDomain(domain: ProjectDomain): Project[] {
  return projects.filter((p) => p.domain === domain);
}