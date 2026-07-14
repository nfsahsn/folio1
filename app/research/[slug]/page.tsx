import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";
import { getResearchNoteBySlug } from "@/data/research";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://monjurul.dev";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const note = getResearchNoteBySlug(slug);
  if (!note) return {};
  return {
    title: `${note.title} | Research Note`,
    description: note.question.substring(0, 155) + "...",
    openGraph: {
      title: `${note.title} | Research Note`,
      description: note.question.substring(0, 155) + "...",
      images: [{ url: `${baseUrl}/og/research/${slug}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${note.title} | Research Note`,
      description: note.question.substring(0, 155) + "...",
      images: [`${baseUrl}/og/research/${slug}`],
    },
  };
}

const domainTagColors: Record<string, string> = {
  FPGA: "text-accent-fpga bg-accent-fpga/20 border-accent-fpga/30",
  "Edge AI": "text-accent-ai bg-accent-ai/20 border-accent-ai/30",
  Research: "text-accent-research bg-accent-research/20 border-accent-research/30",
  Embedded: "text-accent-embedded bg-accent-embedded/20 border-accent-embedded/30",
};

const sections: { id: string; title: string; key: keyof Pick<import("@/data/research").ResearchNote, "motivation" | "technicalBackground" | "experiment" | "findings" | "implications" | "nextDirection"> }[] = [
  { id: "motivation", title: "Motivation", key: "motivation" },
  { id: "technical-background", title: "Technical Background", key: "technicalBackground" },
  { id: "experiment", title: "Experiment / Method", key: "experiment" },
  { id: "findings", title: "Findings", key: "findings" },
  { id: "implications", title: "Implications", key: "implications" },
  { id: "next-direction", title: "Next Direction", key: "nextDirection" },
];

export default async function ResearchNotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getResearchNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1 pt-24">
        <div className="max-w-[900px] mx-auto px-6 py-12">
          <header className="mb-12 border-b border-border-subtle pb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className={`inline-flex items-center px-3 py-1 text-overline font-semibold rounded border ${domainTagColors[note.domain] || "text-text-secondary bg-bg-tertiary border-border-subtle"}`}>
                {note.domain.toUpperCase()}
              </span>
              <span className="inline-flex items-center text-caption font-semibold px-2.5 py-1 rounded border border-border-subtle bg-bg-tertiary text-text-secondary uppercase tracking-wider">
                {note.status}
              </span>
            </div>
            <h1 className="text-display-md font-semibold text-text-primary mb-4">{note.title}</h1>
            <p className="text-body-lg text-text-secondary">{note.question}</p>
            <time className="inline-block mt-4 text-caption text-text-tertiary" dateTime={note.date}>
              {new Date(note.date).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
            </time>
          </header>

          <div className="space-y-12">
            {sections.map((section) => {
              const content = note[section.key];
              if (!content) return null;
              return (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="text-heading-sm font-semibold text-text-primary mb-4">{section.title}</h2>
                  <p className="text-body-md text-text-secondary leading-relaxed">{content}</p>
                </section>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
