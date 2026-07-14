"use client";

import { useState, useEffect, useRef, useCallback, KeyboardEvent as ReactKeyboardEvent } from "react";
import { motion } from "framer-motion";

export interface TimelineItem {
  id: string;
  marker: string;
  role: string;
  company: string;
  description: string;
  achievements: string[];
}

interface EngineeringTimelineProps {
  items: TimelineItem[];
  orientation?: "vertical" | "horizontal";
}

export function EngineeringTimeline({
  items = [],
  orientation = "vertical",
}: EngineeringTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Smooth scroll active item into view inside the timeline container
  useEffect(() => {
    const activeEl = itemRefs.current[activeIndex];
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest",
      });
    }
  }, [activeIndex]);

  const handleKeyDown = useCallback((e: ReactKeyboardEvent<HTMLUListElement>) => {
    if (items.length === 0) return;

    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % items.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(items.length - 1);
    }
  }, [items.length]);

  if (!items || items.length === 0) {
    return <p className="text-text-tertiary">No timeline milestones available.</p>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Navigation List */}
      <ul
        ref={containerRef}
        role="list"
        aria-label="Engineering milestones"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="lg:col-span-4 space-y-4 outline-none focus:ring-2 focus:ring-accent-primary p-2 rounded-lg bg-bg-secondary border border-border-subtle"
      >
        {items.map((item, idx) => (
          <li
            key={item.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            role="listitem"
            aria-current={activeIndex === idx ? "true" : undefined}
            onClick={() => setActiveIndex(idx)}
            className={`cursor-pointer p-4 rounded-lg transition-all duration-200 border ${
              activeIndex === idx
                ? "border-accent-primary bg-accent-primary-subtle text-text-primary"
                : "border-transparent hover:bg-bg-tertiary text-text-secondary"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-caption text-accent-primary font-bold">{item.marker}</span>
              <span className="text-caption text-text-tertiary">{item.company}</span>
            </div>
            <h4 className="font-semibold mt-1">{item.role}</h4>
          </li>
        ))}
      </ul>

      {/* Content Panel */}
      <div className="lg:col-span-8 p-6 bg-bg-secondary border border-border-subtle rounded-xl min-h-[300px]">
        {items[activeIndex] && (
          <motion.div
            key={items[activeIndex].id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0, 0, 0.58, 1] }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-baseline gap-2 justify-between border-b border-border-subtle pb-4">
              <div>
                <h3 className="text-heading-md font-semibold text-text-primary">
                  {items[activeIndex].role}
                </h3>
                <p className="text-body-md text-accent-primary font-medium">
                  {items[activeIndex].company}
                </p>
              </div>
              <span className="font-mono text-body-md font-bold px-3 py-1 rounded bg-bg-tertiary text-text-secondary">
                {items[activeIndex].marker}
              </span>
            </div>

            <p className="text-body-md text-text-secondary leading-relaxed">
              {items[activeIndex].description}
            </p>

            <div>
              <h4 className="text-caption font-semibold text-text-primary uppercase tracking-wider mb-2">
                Key Contributions & Outcomes
              </h4>
              <ul className="space-y-2">
                {items[activeIndex].achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-3 text-body-sm text-text-secondary">
                    {/* Visual Marker */}
                    <div
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-primary flex-shrink-0"
                    />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
