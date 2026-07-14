"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0, 0, 0.58, 1] as const },
  },
};

export default function ContactCTA() {
  return (
    <section
      className="py-28 px-6 bg-bg-primary relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--gradient-glow)" }} aria-hidden="true" />

      <div className="max-w-[1200px] mx-auto relative">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 id="contact-heading" className="text-display-md font-semibold mb-4" variants={item}>
            Let's solve hard engineering problems together.
          </motion.h2>

          <motion.p className="text-body-lg text-text-secondary mb-10" variants={item}>
            Hardware-software engineer focused on credible technical work. Available for FPGA/RTL design, embedded systems research, and open hardware collaboration.
          </motion.p>

<motion.div className="flex flex-col sm:flex-row gap-4 justify-center mb-12" variants={item}>
             <Button asLink="/work" size="md" variant="primary">
               View Projects
             </Button>
             <Button asLink="/resume.pdf" size="md" variant="ghost" download>
               Resume (PDF)
             </Button>
             <Button asLink="/contact" size="md" variant="ghost">
               Contact
             </Button>
           </motion.div>

          <motion.div className="mb-12 max-w-2xl mx-auto" variants={item}>
            <div className="p-6 bg-bg-secondary border border-border-subtle rounded-xl">
              <div className="flex items-center justify-center gap-8">
                <div className="text-center">
                  <span className="block text-display-sm font-bold text-text-primary">3</span>
                  <span className="text-caption text-text-tertiary">Open Repos</span>
                </div>
                <div className="w-px h-12 bg-border-subtle" />
                <div className="text-center">
                  <span className="block text-display-sm font-bold text-text-primary">1kHz+</span>
                  <span className="text-caption text-text-tertiary">Control Loops</span>
                </div>
                <div className="w-px h-12 bg-border-subtle" />
                <div className="text-center">
                  <span className="block text-display-sm font-bold text-text-primary">100MHz</span>
                  <span className="text-caption text-text-tertiary">Timing Closure</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-xl mx-auto" variants={item}>
            <a
              href="mailto:hello@alphascience.lab"
              className="group flex flex-col items-center text-text-secondary hover:text-accent-primary transition-colors"
            >
              <span className="text-heading-sm font-semibold mb-1 group-hover:text-accent-primary transition-colors">Email</span>
              <span className="text-body-sm">hello@alphascience.lab</span>
              <span className="text-caption text-text-tertiary mt-1">Personal lab alias</span>
            </a>
            <a
              href="https://github.com/nfsahsn"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-text-secondary hover:text-accent-primary transition-colors"
            >
              <span className="text-heading-sm font-semibold mb-1 group-hover:text-accent-primary transition-colors">GitHub</span>
              <span className="text-body-sm">@nfsahsn</span>
            </a>
            <a
              href="https://linkedin.com/in/monjurul-bhuiyan"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-text-secondary hover:text-accent-primary transition-colors"
            >
              <span className="text-heading-sm font-semibold mb-1 group-hover:text-accent-primary transition-colors">LinkedIn</span>
              <span className="text-body-sm">Monjurul Bhuiyan</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}