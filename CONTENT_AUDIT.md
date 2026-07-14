# Engineering Portfolio Content & Evidence Audit

## 1. Portfolio Identity Assessment
**Assessment:** The portfolio clearly indicates a focus on hardware engineering, specifically FPGA, RTL, Embedded Systems, and Edge AI. However, the professional identity relies heavily on keyword dumping rather than a cohesive value proposition. The strongest technical fields are demonstrably FPGA and Embedded Systems, supported by rigorous project documentation. The roles being sought are evident (FPGA/RTL/Embedded roles), but the positioning is too broad and lacks a differentiating statement (e.g., "I build X for Y").
**Vague/Conflicting Positioning:** The hero headline ("FPGA · RTL · Embedded Systems · Edge AI") and contact CTA ("Open to FPGA / RTL / Embedded Systems Roles") read like SEO keyword lists rather than a professional identity. "Alpha Science Lab" as an email/contact entity creates confusion about whether the portfolio represents an individual or a company.

## 2. Strongest Three Sections
1. **Work Detail / Case Studies:** Exceptional engineering depth. The breakdown of Problem, Architecture, Constraints, Validation, and Outcomes, along with specific metrics (e.g., 58% LUT utilization, 1kHz control loop), is far above average.
2. **Capability Matrix:** The evidence-based approach of linking specific skills directly to project implementations is highly credible and avoids the common pitfall of arbitrary self-rated skill bars.
3. **Research Section:** Documenting ongoing inquiries (e.g., "Can open-source tools achieve timing parity with commercial FPGA synthesis?") demonstrates engineering curiosity, maturity, and a methodical approach to problem-solving.

## 3. Weakest Three Sections
1. **Hero Section:** Lacks a value proposition, visual anchor, or immediate proof of work. The H1 and H2 combination fails to create a strong, memorable first impression.
2. **About Section:** Described as just two paragraphs of text with a decorative but uninformative "Skills Ecosystem" orbital diagram. It misses the opportunity to connect personal motivations, education, and career trajectory.
3. **Alpha Lab Section:** Underdeveloped. Featuring only three initiatives with one-sentence descriptions competes unnecessarily with the much stronger Research section while delivering less substance.

## 4. Recommended Project Order
The current project ordering is logical and supports the target roles well.
1. **RISC-V Pipeline Core on Xilinx Artix-7** (FPGA / RTL focus - Highly complex, foundational engineering)
2. **ESP32-Based Robotic Arm Controller** (Embedded Systems / Robotics focus - Strong real-time constraints and math)
3. **Edge AI: Real-time Object Detection on ESP32-CAM** (Edge AI / Embedded focus - Shows modern TinyML application)
*Recommendation:* Keep this order. It leads with the most structurally complex (FPGA/RTL) and cascades down to embedded control and applied AI.

## 5. Detailed Issue List

**Issue ID:** CONTENT-01
**Priority:** P1
**Section:** Hero Section
**Current problem:** The H2 is a keyword list (`FPGA · RTL · Embedded Systems · Edge AI`), failing to communicate a unique value proposition.
**Evidence:** `UI-UX-AUDIT.md` (Biggest Weaknesses #3)
**Why it matters:** Recruiters and engineering managers need to understand *what* you build and *why* it matters within the first 3 seconds, not just the tools you use.
**Recommended improvement:** Replace H1/H2 keyword dump with a statement like: *"I build high-performance hardware systems — from RTL architecture to real-time edge deployment."*

**Issue ID:** CONTENT-02
**Priority:** P0
**Section:** Project Explorer (Cards)
**Current problem:** Project cards lack visual evidence of the work.
**Evidence:** `UI-UX-AUDIT.md` reports "Zero project screenshots/demos on cards — Every project card is text-on-gray-box."
**Why it matters:** Hardware and embedded projects require visual proof (waveforms, PCBs, physical hardware in action) to establish immediate credibility. Text-only cards create a massive credibility gap.
**Recommended improvement:** Ensure the `thumbnail` and `coverImage` properties defined in `data/projects.ts` (e.g., `/images/projects/riscv-pipeline.svg`) are visibly implemented and rendered on the project cards.

**Issue ID:** CONTENT-03
**Priority:** P1
**Section:** Capability Matrix
**Current problem:** Cognitive overload. 30 interactive skill links across 5 layers with no visual hierarchy.
**Evidence:** `UI-UX-AUDIT.md` (Biggest Weaknesses #4)
**Why it matters:** While the evidence-based linking is great, presenting a dense 30-item matrix overwhelms recruiters who are scanning for key qualifications.
**Recommended improvement:** Group skills into 3 core buckets (Digital Logic, Embedded Control, Intelligent Edge) and use progressive disclosure or summary bars.

**Issue ID:** CONTENT-04
**Priority:** P2
**Section:** Contact CTA
**Current problem:** The headline reads "Open to FPGA / RTL / Embedded Systems Roles" and the contact email uses `hello@alphascience.lab`.
**Evidence:** `UI-UX-AUDIT.md` (Contact CTA)
**Why it matters:** The headline feels transactional rather than inviting, and the email domain creates ambiguity about your identity (Individual vs. Agency).
**Recommended improvement:** Change the headline to *"Let's solve hard engineering problems together."* Clarify the context of "Alpha Science Lab" or use a personal email address for job inquiries.

**Issue ID:** CONTENT-05
**Priority:** P2
**Section:** Project Details (Edge AI)
**Current problem:** The Quantization Report artifact is listed as "pending" and proof status is "partial".
**Evidence:** `data/projects.ts` (Edge AI project artifacts)
**Why it matters:** Incomplete artifacts in a portfolio can signal abandoned work or lack of follow-through, especially for a project positioned as a major portfolio piece.
**Recommended improvement:** Either complete and link the Quantization Report, or remove the artifact entry until it is ready.

## 6. Skills Supported by Evidence
- **FPGA & RTL:** Verilog, SystemVerilog, Vivado, RISC-V Architecture (Supported by the RISC-V Pipeline project, complete with LUT metrics and GitHub repo).
- **Embedded Control:** C++, ESP-IDF, FreeRTOS, Real-time kinematics (Supported by the Robotic Arm project, 1kHz control loop metrics, and repo).
- **Edge AI:** TensorFlow Lite, Quantization (INT8), ESP32-CAM (Supported by the Object Detection project and research notes).

## 7. Skills that Lack Evidence
- **Hardware Design / PCB:** While embedded systems are heavily featured, there is no direct evidence (schematics, routing, fabrication files) of custom PCB design, which is often expected in broad embedded roles.
- **Continuous Integration / Testing:** While validation is mentioned, automated testbenches (UVM, CI/CD pipelines) are not explicitly showcased as artifacts.

## 8. Missing Project Materials
- **Visual Proof:** The `UI-UX-AUDIT.md` explicitly calls out a lack of waveform screenshots, architecture diagrams, or hardware photos rendered in the live UI, despite some image paths existing in the data files.
- **Quantization Report:** Listed as pending for the Edge AI project.
- **CV Alignment:** (Note: PDF CV could not be parsed, ensure dates and skills in the CV exactly match the timelines and metrics in `projects.ts`).

## 9. Three Highest-Impact Content Changes
1. **Rewrite the Hero Value Proposition:** Transform the keyword list into a compelling professional summary sentence.
2. **Surface Visual Artifacts:** Expose the architectural diagrams, waveforms, and hardware photos directly on the project cards and within the case study bodies (not just as links).
3. **Consolidate 'Alpha Lab':** Merge the underdeveloped "Lab" section into the much stronger "Research" section to create a single, high-impact area for ongoing engineering inquiries.

## 10. Recruiter Decision
**Interview**

## 11. Explanation of the Recruiter Decision
The engineering substance presented in the case studies (`data/projects.ts` and research notes) is exceptionally strong and easily passes technical muster. The applicant demonstrates a mature understanding of system constraints (e.g., LUT utilization, control loop latency, memory quantization), which is rare for junior candidates and highly attractive for mid-level to senior roles. 

While the visual presentation and hero messaging need refinement (currently masking the quality of the work), the sheer depth of the engineering documentation, the evidence-based approach to skills, and the demonstrable hardware metrics warrant an immediate technical screening/interview. The portfolio proves the candidate can execute complex, multi-domain hardware/software systems.
