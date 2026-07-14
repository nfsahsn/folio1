"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/components/ui/motion-variants";

const steps = [
  { title: "Spec & Research", desc: "Define requirements, explore trade-offs, survey existing solutions." },
  { title: "Architecture & Design", desc: "Design system architecture, select components, plan interfaces." },
  { title: "Implement & Test", desc: "Write RTL/firmware, simulate, iterate on hardware-in-loop." },
  { title: "Validate & Document", desc: "Benchmark against constraints, document findings, open-source deliverables." },
];

export default function HowIEngineer() {
  return (
    <section className="py-16 px-6 bg-bg-primary">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-heading-lg font-semibold mb-8 text-text-primary">How I Engineer</h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              className="p-6 bg-bg-secondary border border-border-subtle rounded-xl"
              variants={staggerItem}
            >
              <span className="text-display-sm font-bold text-accent-primary font-mono">0{i + 1}</span>
              <h3 className="text-heading-sm font-semibold mt-2 mb-2 text-text-primary">{step.title}</h3>
              <p className="text-body-sm text-text-secondary">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}