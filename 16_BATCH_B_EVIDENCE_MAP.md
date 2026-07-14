# 16_BATCH_B_EVIDENCE_MAP

## IMP-005 - Project Evidence Is Thin Or Uneven

- **Issue ID:** IMP-005
- **Page or section:** Project Explorer and Work Detail Pages
- **Verified facts:** The three core projects (RISC-V Pipeline, ESP32 Robotic Arm, Edge AI) have verified GitHub repositories and architecture diagrams defined in `projects.ts`.
- **Personal contribution:** The `technicalContribution` field lists specific engineering work (e.g., implementing 5-stage pipeline, C++ inverse kinematics solver, TFLite quantization).
- **Team contribution:** Not explicitly defined in the project data (currently implies solo work).
- **Supporting evidence:** GitHub repo links, metric measurements (e.g., 58% LUT utilization, 1kHz control loop), and diagram SVGs.
- **Safe claims:** "Developed a 5-stage RISC-V pipeline with 58% LUT utilization," "Achieved 1kHz control loop on ESP32."
- **Unsupported claims:** Any claim that the projects are fully deployed in production (all seem to be lab/prototype implementations).
- **Missing evidence:** Visual thumbnails and cover images are defined in the data (`/images/projects/riscv-pipeline.svg`) but not visually surfaced on the frontend UI.
- **Recommended correction direction:** Update the frontend components (`ProjectExplorer.tsx`, `ProjectDetailContent.tsx`) to explicitly render the existing thumbnail images, diagrams, and explicit GitHub links.

## IMP-006 - Hero And About Claims Need Factual Support

- **Issue ID:** IMP-006
- **Page or section:** Hero Section / About Section
- **Verified facts:** Demonstrated capability in FPGA (Verilog/Vivado), Embedded (C++/ESP32/FreeRTOS), and Edge AI (TFLite).
- **Personal contribution:** N/A (Applies to overall identity).
- **Team contribution:** N/A
- **Supporting evidence:** The three flagship projects provide direct evidence for the skills listed in the Capability Matrix.
- **Safe claims:** "Hardware and Embedded Systems Engineer specializing in RTL design, real-time control, and TinyML."
- **Unsupported claims:** Unquantifiable terms like "Expert," "Mastered," or claims of arbitrary years of experience without CV parsing validation.
- **Missing evidence:** The PDF CV was unreadable, meaning any broad timeline or industry experience claims cannot be validated against the portfolio text.
- **Recommended correction direction:** Rewrite the Hero headline to focus purely on the technical outputs demonstrated in the projects (e.g., "I build high-performance hardware systems..."). Avoid years of experience or mastery claims unless explicitly backed by the CV.

## IMP-007 - Personal Contribution Is Not Explicit Enough

- **Issue ID:** IMP-007
- **Page or section:** Work Detail / Case Studies
- **Verified facts:** The `technicalContribution` field in `projects.ts` accurately describes the technical implementation details.
- **Personal contribution:** High technical ownership (e.g., "Designed and implemented a complete 5-stage pipeline").
- **Team contribution:** Currently undefined. It is ambiguous whether these were team academic projects or solo endeavors.
- **Supporting evidence:** GitHub repositories hosted under a personal account.
- **Safe claims:** Specifying the exact sub-systems built (e.g., "Implemented custom F-extension for floating-point operations").
- **Unsupported claims:** Claiming 100% ownership if any project was actually a group capstone project.
- **Missing evidence:** Explicit labeling of "Solo Project" vs "Team Project" in the UI.
- **Recommended correction direction:** Add an explicit "My Role" or "Contribution" sub-header in the case study UI that clearly states "Sole Developer" or specifies the exact team boundary. Ensure "Next Work" items are not confused with completed work.

## IMP-008 - Edge AI Pending Report Weakens Credibility

- **Issue ID:** IMP-008
- **Page or section:** Edge AI Object Detection Case Study
- **Verified facts:** The project achieved ~134ms latency and a 224KB model size using an INT8 YOLOv5n model.
- **Personal contribution:** Quantized and optimized the YOLOv5 model.
- **Team contribution:** N/A
- **Supporting evidence:** GitHub code repository is verified.
- **Safe claims:** "Model quantized via post-training quantization resulting in a 224KB footprint."
- **Unsupported claims:** Any reliance on the unlinked Quantization Report to prove mAP accuracy.
- **Missing evidence:** The `Quantization Report` artifact is explicitly marked as `proofStatus: "pending"`.
- **Recommended correction direction:** Remove the "Quantization Report" artifact from the UI entirely until the document is completed, or clearly label it as "Work in Progress" so it does not appear as a broken or missing link.
