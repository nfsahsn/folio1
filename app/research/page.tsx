import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { researchNotes } from "@/data/research";

export const metadata: Metadata = {
  title: "Research Notes & Engineering Insights | MD Monjurul Islam Bhuiyan",
  description: "Technical research logs and experimental findings on digital logic, FPGA architectures, latency analysis, and edge computing paradigms.",
  openGraph: {
    title: "Research Notes & Engineering Insights | MD Monjurul Islam Bhuiyan",
    description: "Technical research logs on FPGA, digital logic, and edge computing.",
  },
};

const domainTagVariant: Record<string, string> = {
  FPGA: "bg-accent-fpga/20 text-accent-fpga border border-accent-fpga/30",
  "Edge AI": "bg-accent-ai/20 text-accent-ai border border-accent-ai/30",
  Research: "bg-accent-research/20 text-accent-research border border-accent-research/30",
  Embedded: "bg-accent-embedded/20 text-accent-embedded border border-accent-embedded/30",
};

export default function ResearchPage() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1 pt-24">
        <section className="py-24 px-6">
          <div className="max-w-[1200px] mx-auto">
            <h1 id="research-heading" className="text-heading-lg font-bold mb-6 scroll-mt-24">Research Notes</h1>
            <p className="text-body-lg text-text-secondary mb-12 max-w-2xl">
              Technical investigations documenting experiments, findings, and implications across FPGA design, embedded systems, and edge AI.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {researchNotes.map((note) => (
                <div key={note.slug}>
                  <a
                    href={`/research/${note.slug}`}
                    className="block p-6 bg-bg-secondary border border-border-subtle rounded-xl hover:border-border-default transition-all duration-300"
                  >
                    <div className="mb-4 flex items-center gap-2 flex-wrap">
                      <span
                        className={`inline-flex items-center px-2 py-1 text-overline font-semibold rounded border ${domainTagVariant[note.domain] || "bg-bg-tertiary text-text-secondary border-border-subtle"}`}
                      >
                        {note.domain.toUpperCase()}
                      </span>
                      <span className="inline-flex items-center text-caption font-semibold px-2 py-0.5 rounded border border-border-subtle bg-bg-tertiary text-text-secondary uppercase tracking-wider">
                        {note.status}
                      </span>
                    </div>
                    <h2 className="text-heading-sm font-semibold mb-3">{note.title}</h2>
                    <p className="text-body-sm text-text-secondary mb-4 line-clamp-3">{note.question}</p>
                    <time className="text-caption text-text-tertiary" dateTime={note.date}>
                      {new Date(note.date).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                    </time>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}