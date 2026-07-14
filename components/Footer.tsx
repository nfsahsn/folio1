import Link from "next/link";

const footerLinks = {
  navigation: [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/research", label: "Research" },
    { href: "/lab", label: "Lab" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  social: [
    { href: "https://github.com/nfsahsn", label: "GitHub", ariaLabel: "GitHub Profile" },
    { href: "https://linkedin.com/in/monjurul-bhuiyan", label: "LinkedIn", ariaLabel: "LinkedIn Profile" },
    { href: "mailto:hello@alphascience.lab", label: "Email", ariaLabel: "Email Contact" },
  ],
};

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="mt-auto border-t border-border-subtle bg-bg-secondary"
    >
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 rounded-xl bg-accent-primary/20 border border-accent-primary/30 flex items-center justify-center">
                <span className="text-heading-sm font-bold text-accent-primary" style={{ fontFamily: "var(--font-family-mono)" }}>M</span>
              </div>
              <span className="text-heading-sm font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
                MD Monjurul Islam Bhuiyan
              </span>
            </Link>
            <p className="text-body-sm text-text-secondary max-w-md">
              FPGA, RTL, and Embedded Systems Engineer building intelligent hardware systems from RTL to edge deployment.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-1">
            <h3 className="text-caption font-semibold text-text-primary mb-4 uppercase">
              Navigation
            </h3>
            <ul className="space-y-2">
              {footerLinks.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-text-secondary hover:text-accent-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Social links" className="md:col-span-1">
            <h3 className="text-caption font-semibold text-text-primary mb-4 uppercase">
              Connect
            </h3>
            <ul className="space-y-2">
              {footerLinks.social.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-label={link.ariaLabel}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 text-body-sm text-text-secondary hover:text-accent-primary transition-colors duration-200"
                  >
                    {link.label === "GitHub" && (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
                      </svg>
                    )}
                    {link.label === "LinkedIn" && (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 01.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                      </svg>
                    )}
                    {link.label === "Email" && (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M1.5 4.5l5.5 3.667L12.5 4.5M2 3h12a1 1 0 011 1v8a1 1 0 01-1 1H2a1 1 0 01-1-1V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-caption text-text-tertiary">
            © {new Date().getFullYear()} MD Monjurul Islam Bhuiyan. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-caption text-text-disabled">
              Built with Next.js, Tailwind, Framer Motion
            </span>
<a
               href="/resume.pdf"
               download
               className="text-caption text-text-tertiary hover:text-accent-primary transition-colors duration-200"
             >
               Resume (PDF)
             </a>
          </div>
        </div>
      </div>
    </footer>
  );
}