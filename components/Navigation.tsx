"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useMotionValueEvent, useScroll, motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home", sectionId: "hero" },
  { href: "/work", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/lab", label: "Lab" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("/");
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const scrollRaf = useRef<number | null>(null);
  const scrollValue = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    scrollValue.current = latest;
    if (scrollRaf.current !== null) return;
    scrollRaf.current = requestAnimationFrame(() => {
      scrollRaf.current = null;
      const previous = scrollY.getPrevious() ?? 0;
      if (scrollValue.current > previous && scrollValue.current > 64) {
        setHidden(true);
      } else {
        setHidden(false);
      }
    });
  });

  useEffect(() => {
    if (pathname !== "/") {
      const baseRoute = "/" + pathname.split("/")[1];
      setActiveSection(baseRoute);
      return;
    }

    const sectionMap: Record<string, string> = {
      "hero": "/",
      "domains-heading": "/",
      "projects-heading": "/work",
      "capability-heading": "/",
      "research-heading": "/research",
      "lab-heading": "/lab",
      "contact-heading": "/contact",
    };

    const sections = Object.keys(sectionMap);
    const elements = sections.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    if (elements.length === 0) {
      setActiveSection("/");
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const route = sectionMap[id];
          if (route) {
            setActiveSection(route);
          }
        }
      });
    }, observerOptions);

    elements.forEach((el) => observer.observe(el));
    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        return;
      }

      if (e.key === "Tab") {
        if (!mobileMenuRef.current) return;
        const focusableElements = mobileMenuRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex="0"]'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isMobileMenuOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [isMobileMenuOpen]);

  const menuVariants = {
    closed: { x: "100%" },
    open: { x: 0 },
  };

  const itemVariants = {
    closed: { opacity: 0, x: 20 },
    open: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.05 * index,
        duration: 0.3,
        ease: [0, 0, 0.58, 1] as const,
      },
    }),
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <motion.nav
        aria-label="Main navigation"
        className="fixed top-0 left-0 right-0 h-16 z-50 bg-bg-glass backdrop-blur-lg border-b border-border-subtle will-change-transform"
        initial={{ y: 0 }}
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: 0.3, ease: [0, 0, 0.58, 1] as const }}
      >
        <div className="max-w-[1200px] mx-auto h-full px-6 lg:px-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-accent-primary/20 border border-accent-primary/30 flex items-center justify-center">
              <span className="text-heading-sm font-bold text-accent-primary" style={{ fontFamily: "var(--font-family-mono)" }}>M</span>
            </div>
            <span className="text-heading-sm font-semibold tracking-tight text-text-primary group-hover:text-accent-primary transition-colors truncate max-w-[140px] sm:max-w-none">
              MD Monjurul Islam Bhuiyan
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-body-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                {link.label}
                {activeSection === link.href && (
                  <motion.span
                    className="absolute bottom-[-4px] left-0 right-0 h-0.5 bg-accent-primary"
                    layoutId="nav-indicator"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.2, ease: [0, 0, 0.58, 1] as const }}
                    style={{ transformOrigin: "center" }}
                  />
                )}
              </Link>
            ))}
          </div>

<div className="hidden md:flex items-center gap-3">
             <a
               href="/resume.pdf"
               download
               className="px-4 py-2 text-body-sm text-text-primary border border-border-default rounded-lg hover:bg-bg-tertiary transition-colors duration-200"
             >
               Resume
             </a>
             <Link
               href="/contact"
               className="px-4 py-2 text-body-sm text-bg-primary bg-accent-primary rounded-lg hover:bg-[#85CC00] transition-all duration-200"
             >
               Contact
             </Link>
           </div>

<button
             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
             className="md:hidden w-12 h-12 flex items-center justify-center text-text-primary cursor-pointer"
             aria-label="Toggle mobile menu"
             aria-expanded={isMobileMenuOpen}
             aria-controls="mobile-menu"
           >
            <span className="sr-only">{isMobileMenuOpen ? "Close menu" : "Open menu"}</span>
            <motion.div
              className="w-6 h-6 relative flex flex-col justify-center items-center"
              animate={isMobileMenuOpen ? "open" : "closed"}
            >
              <motion.span
                className="absolute w-6 h-0.5 bg-text-primary rounded-full"
                variants={{
                  closed: { y: -5, rotate: 0 },
                  open: { y: 0, rotate: 45 },
                }}
                transition={{ duration: 0.3, ease: [0, 0, 0.58, 1] }}
              />
              <motion.span
                className="absolute w-6 h-0.5 bg-text-primary rounded-full"
                variants={{
                  closed: { opacity: 1 },
                  open: { opacity: 0 },
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="absolute w-6 h-0.5 bg-text-primary rounded-full"
                variants={{
                  closed: { y: 5, rotate: 0 },
                  open: { y: 0, rotate: -45 },
                }}
                transition={{ duration: 0.3, ease: [0, 0, 0.58, 1] }}
              />
            </motion.div>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-bg-primary pt-24 px-6 overflow-y-auto"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{ duration: 0.3, ease: [0, 0, 0.58, 1] as const }}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.div key={link.href} variants={itemVariants} custom={index}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center h-12 text-heading-sm text-text-primary border-b border-border-subtle"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
<motion.div variants={itemVariants} custom={navLinks.length}>
                 <a
                   href="/resume.pdf"
                   download
                   onClick={() => setIsMobileMenuOpen(false)}
                   className="flex items-center h-12 text-heading-sm text-text-primary border-b border-border-subtle"
                 >
                   Resume
                 </a>
               </motion.div>
              <motion.div variants={itemVariants} custom={navLinks.length + 1}>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center h-12 text-heading-sm text-accent-primary border-b border-border-subtle"
                >
                  Contact
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
