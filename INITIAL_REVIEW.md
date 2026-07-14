# Initial Portfolio Review

This document records the baseline review and specialist audit plan for improving the existing engineering portfolio. It is a planning artifact only; it does not approve implementation.

## A. Current Portfolio Diagnosis

The portfolio currently communicates a hardware-centric engineer focused on FPGA/RTL, embedded systems, robotics control, and edge AI. That identity is mostly clear within the first ten seconds because the hero says "I build high-performance hardware systems - from RTL to edge deployment," and the first project area is FPGA/RTL-heavy.

The portfolio is not being rebuilt from scratch. The existing structure already has a clear foundation: a hero, engineering domains, flagship project cards, evidence-linked capabilities, research notes, lab context, contact paths, and case-study pages.

### Strongest Parts

1. Clear technical positioning around FPGA, RTL, embedded systems, robotics, and edge AI.
2. Project data includes useful recruiter signals: problem, contribution, tools, metrics, proof status, artifacts, lessons, limitations, and next work.
3. Case-study pages are structurally strong, with table of contents, metrics, artifacts, architecture diagrams, mobile mini-TOC, and evidence sections.

### Weakest Parts

1. Evidence is still thin: several claims rely on text instead of photos, reports, demos, waveform captures, repo activity, or benchmark artifacts.
2. The resume link is risky: `public/resume.pdf` is only 248 bytes and effectively not a usable CV.
3. Some claims need proof or softer wording, especially "5 Years Experience," "15 Projects Completed," "Domains Mastered," research findings, and measured metrics.

### Projects That Should Receive Most Attention

1. RISC-V Pipeline Core on Xilinx Artix-7: strongest alignment with FPGA/RTL roles.
2. ESP32-Based Robotic Arm Controller: strong fit for embedded systems and robotics roles if backed by photos, firmware evidence, and control-loop validation.
3. Edge AI Object Detection on ESP32-CAM: useful for edge AI roles, but should be strengthened only after adding model, benchmark, and deployment evidence.

### Confusing Or Credibility-Reducing Sections

- Alpha Science Lab says it is not a company, but site metadata currently treats it as an organization affiliation.
- About copy includes broad claims like "research and industry" without CV-backed context.
- Hero stats are persuasive but not evidence-linked.
- Research notes include detailed experimental claims that need reports, logs, or clearer "research note" framing.

### Target Role Alignment

The current portfolio is strongly aligned with FPGA/RTL, embedded systems, robotics, and edge AI internships. It is less directly aligned with general software internships unless the portfolio adds clearer software engineering signals such as testing, APIs, maintainability, deployment, collaboration, and production readiness.

## B. Missing Information

The following materials are needed before making reliable implementation decisions:

- Actual live portfolio URL and deployment target.
- Real CV/resume PDF.
- Final target-role priority order.
- GitHub repository URLs and confirmation that linked repos are public and current.
- Project reports, demo videos, photos, waveform screenshots, schematics, benchmark logs, and certificates.
- For each project: what was personal work, team work, coursework, research, or planned/future work.
- Evidence for metrics including 100MHz, 58% LUT utilization, 1kHz control loop, +/-1 degree accuracy, ~134ms inference latency, 224KB model size, and mAP claims.
- Decision on whether Alpha Science Lab should be presented as a personal lab brand, an organization, or removed from structured metadata.

## C. Specialist Audit Plan

### Gemini 3.1 Pro - Content And Project Audit

Gemini 3.1 Pro should examine recruiter clarity and evidence quality.

Responsibilities:

- Validate the professional identity, hero copy, About copy, project ordering, and role alignment.
- Flag unsupported claims, invented-sounding achievements, unclear personal contributions, and missing proof.
- Recommend which project evidence should be added first for FPGA/RTL, embedded, robotics, and edge AI roles.
- Compare project pages against the CV and GitHub repositories once those materials are available.

Do not focus on implementation details, component structure, styling internals, or performance unless they directly affect content credibility.

### HY3 - Technical And Code Audit

HY3 should examine implementation quality, reliability, and deployment readiness.

Responsibilities:

- Review Next.js, React, TypeScript, routing, client/server boundaries, accessibility implementation, SEO metadata, and contact form reliability.
- Confirm build/runtime readiness. Current known blocker: local Node is `v18.19.1`, while Next `16.2.9` requires Node `>=20.9.0`.
- Check broken assets, invalid resume, public links, image handling, dirty build artifacts, and performance risks.
- Preserve existing working features and avoid new dependencies unless necessary.

Do not rewrite copy, reorder projects, or make visual design decisions unless needed to fix a technical defect.

### MiMo v2.5 - Visual And Responsive Design Audit

MiMo v2.5 should examine visual hierarchy, mobile experience, and recruiter scan speed.

Responsibilities:

- Review first-screen clarity, visual hierarchy, mobile readability, project-card scanning, spacing rhythm, and evidence presentation.
- Identify where real project visuals should replace abstract placeholders.
- Check navigation, CTA density, small-screen project filters, case-study readability, and contact section layout.
- Keep the existing dark technical design unless a specific usability problem justifies a change.

Do not rewrite project claims or audit code architecture except where visual behavior depends on it.

## D. Initial Risk List

The following risks could damage recruiter confidence:

- Broken or empty resume link.
- Unsupported metrics that may look fabricated if not backed by artifacts.
- Alpha Science Lab ambiguity, especially if it appears like a company or employer.
- Public GitHub/repository links that are missing, private, empty, or inconsistent with the portfolio.
- Detailed research findings without supporting reports or logs.
- Local production build blocked by Node version mismatch.
- Dirty generated `.next` files and mixed source changes that obscure what is ready to ship.
- Heavy motion or client-side components affecting performance if not restrained.

## E. Existing Strengths To Preserve

The following strengths should not be removed during future implementation:

- The dark engineering aesthetic and green/cyan/orange domain accents.
- The hero's direct FPGA/RTL/embedded positioning.
- Project filtering, featured project layout, and metric-forward cards.
- Evidence-based capability matrix linking skills to project pages.
- Case-study pages with TOC, metrics, artifacts, limitations, lessons, and next work.
- Accessibility foundations: skip link, aria-live filter announcements, focus handling, keyboard navigation, and reduced-motion support.
- Contact paths: resume, GitHub, LinkedIn, email, and contact page.

## Implementation Status

Implementation is not approved by this review. The next step is to collect missing evidence and complete the specialist audits before making code or content changes.
