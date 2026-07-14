"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { staggerContainer, staggerItem } from "@/components/ui/motion-variants";

export default function Hero() {
  return (
    <section id="hero" className="pt-32 pb-20 px-6 scroll-mt-24 relative">
      <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
        <div className="w-full h-full" style={{ background: "var(--gradient-glow)" }} />
      </div>
      
      <motion.div
        className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start relative"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="lg:col-span-7">
          <motion.h1
            className="text-heading-md md:text-display-lg font-bold tracking-tight mb-4 text-text-primary"
            variants={staggerItem}
          >
            MD Monjurul Islam Bhuiyan
          </motion.h1>

          <motion.p
            className="text-heading-sm md:text-heading-md font-medium text-accent-primary mb-6"
            variants={staggerItem}
          >
            I build high-performance hardware systems — from RTL to edge deployment.
          </motion.p>

          <motion.div className="flex items-center gap-2 mb-6" variants={staggerItem}>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-primary" />
            </span>
            <span className="text-body-sm text-accent-primary font-medium">
              Available for FPGA / Embedded opportunities
            </span>
          </motion.div>

<motion.p
             className="text-body-md md:text-body-lg text-text-secondary mb-8 max-w-2xl leading-relaxed"
             variants={staggerItem}
           >
             FPGA, embedded-control, and TinyML projects backed by RISC-V, ESP32 robotics, and ESP32-CAM case studies.
           </motion.p>

<motion.div
             className="flex flex-col sm:flex-row gap-4 mb-12"
             variants={staggerItem}
           >
             <Button asLink="/work" size="md" variant="primary">
               View Projects
             </Button>
             <Button asLink="/resume.pdf" size="md" variant="ghost" download>
               Download Resume
             </Button>
             <Button asLink="/contact" size="md" variant="ghost">
               Contact
             </Button>
           </motion.div>

<motion.div 
             className="grid grid-cols-3 gap-6 max-w-xl border-t border-border-subtle pt-8" 
             variants={staggerItem}
           >
             <CounterStat value={3} label="Flagship Case Studies" />
             <CounterStat value={3} label="Verified Repositories" />
             <CounterStat value={3} label="Focus Areas" />
           </motion.div>
        </div>

        <motion.div 
          className="lg:col-span-5 hidden md:block"
          variants={staggerItem}
        >
          <div className="relative aspect-square max-w-lg">
            <div className="absolute inset-0 rounded-2xl overflow-hidden border border-border-subtle bg-bg-secondary">
              <div className="w-full h-full flex items-center justify-center p-8">
                <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="heroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--accent-fpga)" stopOpacity="0.3" />
                      <stop offset="50%" stopColor="var(--accent-primary)" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="var(--accent-ai)" stopOpacity="0.3" />
                    </linearGradient>
                    <linearGradient id="heroGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--accent-robotics)" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="var(--accent-research)" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  
                  <rect width="400" height="400" fill="#0A0A0B" rx="20" />
                  
                  <path d="M50 200 L150 100 L250 200 L350 150" stroke="url(#heroGrad1)" strokeWidth="2" fill="none" />
                  
                  <circle cx="150" cy="100" r="8" fill="var(--accent-fpga)" />
                  <circle cx="250" cy="200" r="8" fill="var(--accent-primary)" />
                  <circle cx="350" cy="150" r="8" fill="var(--accent-ai)" />
                  
                  <g transform="translate(50, 280)">
                    <rect width="120" height="80" rx="8" fill="#111113" stroke="var(--accent-fpga)" strokeWidth="1.5" />
                    <text x="60" y="30" fill="#F5F5F7" fontFamily="monospace" fontSize="12" textAnchor="middle">FPGA Core</text>
                    <text x="60" y="55" fill="var(--accent-fpga)" fontFamily="monospace" fontSize="10" textAnchor="middle">100MHz</text>
                  </g>
                  
                  <g transform="translate(150, 290)">
                    <rect width="100" height="70" rx="8" fill="#111113" stroke="var(--accent-embedded)" strokeWidth="1.5" />
                    <text x="50" y="25" fill="#F5F5F7" fontFamily="monospace" fontSize="11" textAnchor="middle">ESP32</text>
                    <text x="50" y="45" fill="var(--accent-embedded)" fontFamily="monospace" fontSize="10" textAnchor="middle">1kHz Loop</text>
                  </g>
                  
                  <g transform="translate(270, 270)">
                    <rect width="110" height="90" rx="8" fill="#111113" stroke="var(--accent-ai)" strokeWidth="1.5" />
                    <text x="55" y="30" fill="#F5F5F7" fontFamily="monospace" fontSize="11" textAnchor="middle">Edge AI</text>
                    <text x="55" y="55" fill="var(--accent-ai)" fontFamily="monospace" fontSize="10" textAnchor="middle">&lt;150ms</text>
                  </g>
                </svg>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-primary/10 rounded-full blur-xl" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

interface CounterStatProps {
  value: number;
  label: string;
  isPlus?: boolean;
}

function CounterStat({ value, label, isPlus = false }: CounterStatProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.4 }}
    >
      <span className="block text-heading-md md:text-display-sm font-bold text-text-primary">
        <CountingNumber target={value} isPlus={isPlus} />
      </span>
      <span className="text-caption text-text-tertiary uppercase tracking-wider">{label}</span>
    </motion.div>
  );
}

interface CountingNumberProps {
  target: number;
  isPlus?: boolean;
}

function CountingNumber({ target, isPlus }: CountingNumberProps) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      const increment = target / 30;
      let current = 0;
      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(interval);
        } else {
          setCount(Math.ceil(current));
        }
      }, 30);
      return () => clearInterval(interval);
    }, 200);
    return () => clearTimeout(timer);
  }, [target]);

  return <>{count}{isPlus ? "+" : ""}</>;
}