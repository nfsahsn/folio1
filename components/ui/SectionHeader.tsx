"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  overline?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({ overline, title, description, action, className = "" }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${className}`}>
      {overline && (
        <motion.span
          className="inline-block px-2 py-1 text-overline font-semibold text-accent-primary bg-accent-primary/10 rounded mb-4 uppercase tracking-wider"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0, 0, 0.58, 1] }}
        >
          {overline}
        </motion.span>
      )}
      <motion.h2
        className="text-display-md font-semibold text-text-primary mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0, 0, 0.58, 1], delay: 0.1 }}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          className="text-body-lg text-text-secondary max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0, 0, 0.58, 1], delay: 0.2 }}
        >
          {description}
        </motion.p>
      )}
      {action && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0, 0, 0.58, 1], delay: 0.3 }}
        >
          {action}
        </motion.div>
      )}
    </div>
  );
}