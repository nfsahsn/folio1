"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/components/ui/motion-variants";

export default function AboutSection() {
  return (
    <section id="about" className="pt-24 pb-16 px-6 scroll-mt-24 bg-bg-primary">
      <motion.div
        className="max-w-[1200px] mx-auto"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h1 className="text-heading-lg font-semibold mb-6 text-text-primary" variants={staggerItem}>
          About Me
        </motion.h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div className="lg:col-span-7" variants={staggerItem}>
            <motion.p className="text-body-md text-text-secondary mb-4 max-w-2xl" variants={staggerItem}>
              I'm a hardware and embedded systems engineer focused on RTL design, real-time control, and TinyML prototypes. My portfolio centers on three case studies: a 5-stage RISC-V pipeline on Artix-7, an ESP32 robotic-arm controller, and an ESP32-CAM object-detection pipeline.
            </motion.p>
            
            <motion.p className="text-body-md text-text-secondary mb-6 max-w-2xl" variants={staggerItem}>
              My work emphasizes implementable systems: Verilog/SystemVerilog RTL, ESP-IDF and FreeRTOS firmware, C++ control logic, and TFLite Micro deployment. I document architecture, constraints, validation, limitations, and next work so reviewers can inspect the engineering tradeoffs.
            </motion.p>
            
            <motion.div className="flex flex-wrap gap-4" variants={staggerContainer} initial="hidden" animate="visible">
              {[
                { label: "FPGA / RTL Design", color: "var(--accent-primary)" },
                { label: "Embedded Firmware", color: "var(--accent-primary)" },
                { label: "Edge AI & Computer Vision", color: "var(--accent-primary)" },
              ].map((item) => (
                <motion.div key={item.label} className="flex items-center gap-2 text-body-sm text-accent-primary font-medium" variants={staggerItem}>
                  <span className="inline-block w-2 h-2 bg-accent-primary rounded-full" aria-hidden="true" />
                  {item.label}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div className="lg:col-span-5" variants={staggerItem}>
            <div className="relative">
              <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden border border-border-subtle bg-bg-secondary">
                <div className="w-full h-full flex items-center justify-center p-6">
                  <svg viewBox="0 0 300 375" className="w-full h-full" aria-hidden="true">
                    <rect width="300" height="375" fill="#0A0A0B" rx="24" />
                    <g transform="translate(50, 80)">
                      <rect width="200" height="180" rx="12" fill="#111113" stroke="var(--accent-fpga)" strokeWidth="2" />
                      <text x="100" y="40" fill="#F5F5F7" fontFamily="monospace" fontSize="14" textAnchor="middle">Profile</text>
                      <circle cx="100" cy="90" r="30" fill="var(--accent-primary)" />
                      <text x="100" y="150" fill="#F5F5F7" fontFamily="monospace" fontSize="24" textAnchor="middle">MMIB</text>
                    </g>
                    <g transform="translate(50, 300)">
                      <text x="0" y="0" fill="var(--accent-primary)" fontFamily="monospace" fontSize="12">FPGA</text>
                      <text x="70" y="0" fill="var(--accent-embedded)" fontFamily="monospace" fontSize="12">· Embedded</text>
                      <text x="150" y="0" fill="var(--accent-ai)" fontFamily="monospace" fontSize="12">· Edge AI</text>
                    </g>
                  </svg>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-accent-primary/10 rounded-full blur-lg" />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}