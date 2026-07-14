# 17 Batch B Approved Content

Prepared for GPT-5.5 content review and Poolside M1 insertion.

## Source Attachments Used

- `07_BATCH_B_CONTENT.md`
- `16_BATCH_B_EVIDENCE_MAP.md`
- Existing portfolio text from `components/Hero.tsx`, `components/AboutSection.tsx`, `data/projects.ts`, and `components/ProjectDetailContent.tsx`
- CV status: `public/resume.pdf` is present but only 248 bytes, so CV-derived timeline, years, education, and work-history claims are not verified
- Target roles used for alignment: FPGA/RTL engineering, embedded systems, robotics, edge AI, and hardware-software roles

## Global Writing Rules Applied

- Use only verified facts from `16_BATCH_B_EVIDENCE_MAP.md` and current project data.
- Do not invent metrics, dates, employers, education, team size, production deployment, or project outcomes.
- Clearly separate documented personal contribution from unknown team contribution.
- Keep writing concise and recruiter-friendly.
- Preserve useful engineering details: RTL, RISC-V, Artix-7, ESP32, FreeRTOS, TFLite, INT8, latency, model size, control loop, and LUT utilization where supported.
- Do not rewrite unaffected sections.
- Keep text suitable for the current layout.

## IMP-005

**Issue ID:** IMP-005

**Page:** Work listing and work detail pages

**Section:** Project evidence, project cards, artifacts

**Existing text:**

- RISC-V project artifacts: "GitHub Repository", "Pipeline Architecture Diagram"
- ESP32 robotic arm artifacts: "Firmware Source", "Firmware Architecture"
- Edge AI artifacts: "TensorFlow Model", "Quantization Report" with `proofStatus: "pending"`
- Project cards currently rely primarily on problem, contribution, tools, and metrics.

**Approved replacement:**

Use concise evidence labels and proof summaries in project cards or the evidence area:

```text
Evidence available: GitHub repository and architecture diagram.
```

For the RISC-V Pipeline case study:

```text
Evidence available: GitHub repository and pipeline architecture diagram.
Reported result: 100MHz timing closure and 58% LUT utilization on Artix-7.
```

For the ESP32 Robotic Arm case study:

```text
Evidence available: firmware repository and firmware architecture diagram.
Reported result: 1kHz control loop and +/-1 degree position accuracy in hardware testing.
```

For the Edge AI case study:

```text
Evidence available: GitHub code repository.
Reported lab result: approximately 134ms inference latency with a 224KB INT8 model.
Quantization report: not available yet.
```

If a visual asset is missing, use:

```text
Evidence pending
```

Do not use placeholder visuals as proof.

**Evidence used:**

- `16_BATCH_B_EVIDENCE_MAP.md` says the three core projects have verified GitHub repositories and architecture diagrams defined in `projects.ts`.
- `projects.ts` contains RISC-V 100MHz and 58% LUT utilization.
- `projects.ts` contains ESP32 robotic arm 1kHz control loop and +/-1 degree position accuracy.
- `projects.ts` contains Edge AI approximately 134ms latency and 224KB model size.

**Reason:**

Recruiters and technical interviewers need visible evidence, not just claims. The replacement makes evidence status clear without inventing missing reports or visuals.

**Acceptance-criteria check:**

- Each flagship project has visible evidence or an explicit evidence-pending status.
- No placeholder is presented as proof.
- Evidence wording does not imply production deployment.
- Evidence links must open correctly after Poolside M1 implementation.

## IMP-006

**Issue ID:** IMP-006

**Page:** Home, About

**Section:** Hero, hero stats, About section

**Existing text:**

Hero value proposition:

```text
I build high-performance hardware systems - from RTL to edge deployment.
```

Hero support copy:

```text
Building intelligent hardware systems through RTL design, embedded firmware, and edge AI deployment.
```

Hero stats:

```text
5 Years Experience
15 Projects Completed
3+ Domains Mastered
```

About paragraph 1:

```text
I'm a hardware-centric engineer specializing in FPGA design, RTL development, embedded firmware, and edge AI deployment. Over the past years I have built end-to-end systems that bridge silicon and software, delivering high-performance solutions for research and industry.
```

About paragraph 2:

```text
My work emphasizes clean architecture, reproducible hardware flows, and open-source collaboration. I enjoy exploring emerging toolchains, optimizing silicon utilization, and translating algorithmic insights into silicon-ready implementations.
```

**Approved replacement:**

Keep the hero value proposition:

```text
I build high-performance hardware systems - from RTL to edge deployment.
```

Replace hero support copy with:

```text
FPGA, embedded-control, and TinyML projects backed by RISC-V, ESP32 robotics, and ESP32-CAM case studies.
```

Replace hero stats with evidence-safe stats:

```text
3 Flagship Case Studies
3 Verified Repositories
3 Focus Areas
```

Replace About paragraph 1 with:

```text
I'm a hardware and embedded systems engineer focused on RTL design, real-time control, and TinyML prototypes. My portfolio centers on three case studies: a 5-stage RISC-V pipeline on Artix-7, an ESP32 robotic-arm controller, and an ESP32-CAM object-detection pipeline.
```

Replace About paragraph 2 with:

```text
My work emphasizes implementable systems: Verilog/SystemVerilog RTL, ESP-IDF and FreeRTOS firmware, C++ control logic, and TFLite Micro deployment. I document architecture, constraints, validation, limitations, and next work so reviewers can inspect the engineering tradeoffs.
```

Keep About skill chips, with current labels:

```text
FPGA / RTL Design
Embedded Firmware
Edge AI & Computer Vision
```

**Evidence used:**

- `16_BATCH_B_EVIDENCE_MAP.md` verifies demonstrated capability in FPGA, embedded systems, and Edge AI.
- `projects.ts` verifies RISC-V, Artix-7, ESP32 robotic arm, ESP32-CAM, TFLite, FreeRTOS, C++, Verilog/SystemVerilog, and project case studies.
- CV is unavailable/unreadable, so years and broad experience claims are not verified.

**Reason:**

The approved replacement removes unsupported years, project-count, mastery, and industry claims while preserving the clear hardware identity and target-role alignment.

**Acceptance-criteria check:**

- No unsupported years-of-experience claim remains.
- No "mastered" claim remains.
- No broad "research and industry" claim remains.
- Copy remains aligned with FPGA/RTL, embedded, robotics, and edge AI roles.
- Copy fits the current hero and About layout.

## IMP-007

**Issue ID:** IMP-007

**Page:** Work detail pages

**Section:** Case-study contribution wording

**Existing text:**

RISC-V `technicalContribution`:

```text
Designed and implemented a complete 5-stage pipeline (IF, ID, EX, MEM, WB) with full forwarding, hazard detection, and branch prediction. Integrated custom F-extension for floating-point operations.
```

ESP32 robotic arm `technicalContribution`:

```text
Implemented inverse kinematics solver in C++, FreeRTOS task architecture, and real-time servo control with custom communication protocol.
```

Edge AI `technicalContribution`:

```text
Quantized and optimized YOLOv5 model, implemented camera driver integration, developed inference pipeline with 30fps capture rate.
```

Current team contribution text:

```text
Not explicitly defined in project data.
```

**Approved replacement:**

Add a case-study contribution area using this structure:

```text
My contribution
```

```text
Team contribution
```

For RISC-V Pipeline:

```text
My contribution: Designed and implemented the 5-stage RISC-V pipeline, forwarding and hazard logic, branch handling, and custom F-extension integration in Verilog/SystemVerilog. Validation used simulation test cases and FPGA benchmark runs.

Team contribution: Not documented in the available evidence. Do not label this as solo or team work until confirmed.
```

For ESP32 Robotic Arm:

```text
My contribution: Implemented the C++ inverse kinematics solver, FreeRTOS task structure, servo-control logic, and UART-based communication path for the ESP32 controller.

Team contribution: Not documented in the available evidence. Do not label this as solo or team work until confirmed.
```

For Edge AI Object Detection:

```text
My contribution: Quantized and optimized a YOLOv5n model for INT8 inference, integrated ESP32-CAM capture, and built the TFLite Micro inference and MQTT output pipeline.

Team contribution: Not documented in the available evidence. Do not label this as solo or team work until confirmed.
```

Rename the existing future-work section label if needed:

```text
Next work (not yet complete)
```

**Evidence used:**

- `16_BATCH_B_EVIDENCE_MAP.md` identifies technical contribution fields as the verified source.
- `projects.ts` provides subsystem-level details for each project.
- Team contribution is not explicitly defined, so ownership level must remain conservative.

**Reason:**

The replacement gives recruiters the personal contribution signal they need without claiming solo ownership or inventing team context.

**Acceptance-criteria check:**

- Each case study states personal contribution.
- Team contribution is separated and marked unknown where unverified.
- No project is labeled "solo" unless separate evidence confirms it.
- Next work is clearly not completed work.
- Copy remains concise enough for the current case-study layout.

## IMP-008

**Issue ID:** IMP-008

**Page:** Edge AI Object Detection case study

**Section:** Artifacts, validation, constraints, lessons learned

**Existing text:**

Artifact:

```text
Quantization Report
proofStatus: pending
```

Constraints:

```text
<150ms inference latency, <250KB RAM model size, >85% mAP on target classes, battery operation at <500mW.
```

Validation:

```text
Benchmarked on test images. Model size and target mAP constraints met in lab conditions.
```

Outcome:

```text
Edge AI system running on hardware with inference latency under target.
```

Lessons learned:

```text
Post-training quantization to INT8 preserved mAP within 2% of FP32 baseline. Camera JPEG decode is the latency bottleneck - raw Bayer + NEON-accelerated resize would cut ~40ms. TFLite Micro arena size must be tuned per model; OOM crashes are silent without debug logs.
```

**Approved replacement:**

Remove the pending artifact from the visible artifact list until a real report exists, or render it only as:

```text
Quantization report: work in progress, not linked
```

Preferred artifact list:

```text
GitHub code repository
```

Replace constraints with:

```text
Targeted microcontroller constraints: inference latency under 150ms and model footprint under 250KB.
```

Replace validation with:

```text
Benchmarked inference latency and model size in lab conditions. Accuracy reporting remains pending until the quantization report is available.
```

Replace outcome with:

```text
ESP32-CAM inference pipeline ran in lab testing with approximately 134ms latency and a 224KB INT8 model.
```

Replace lessons learned with:

```text
Post-training INT8 quantization reduced the model footprint to 224KB. Camera decode and tensor conversion remain major latency constraints, and TFLite Micro memory allocation needs explicit debug logging because failures can be hard to diagnose.
```

**Evidence used:**

- `16_BATCH_B_EVIDENCE_MAP.md` verifies approximately 134ms latency, 224KB model size, INT8 YOLOv5n, and GitHub code repository.
- The same evidence map marks the Quantization Report as pending and warns against relying on it for mAP proof.
- `projects.ts` supports ESP32-CAM, TFLite Micro, INT8, MQTT, and YOLOv5n context.

**Reason:**

The replacement removes unsupported mAP proof and avoids making a pending report look like a finished artifact.

**Acceptance-criteria check:**

- Pending Quantization Report is not presented as complete evidence.
- No mAP accuracy claim remains without a linked report.
- Latency and model-size claims remain because they are verified in the evidence map.
- Edge AI project still reads as relevant to embedded and edge AI roles.

## Notes For Poolside M1

- Implement only the approved replacements above for Batch B.
- Do not rewrite unrelated sections.
- Keep current layout length constraints in mind.
- Any new data field for contribution should preserve existing project detail rendering and TypeScript safety.
- If CV or project evidence becomes available later, route it back through Gemini 3.1 Pro before changing these replacements.
