import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProjectDetailContent from "@/components/ProjectDetailContent";
import { notFound } from "next/navigation";
import { getProjectBySlug, Project } from "@/data/projects";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }
  
  return {
    title: `${project.name} | Case Study`,
    description: project.problem,
    openGraph: {
      images: project.coverImage ? [{ url: project.coverImage }] : undefined,
    },
    twitter: {
      images: project.coverImage ? [project.coverImage] : undefined,
    },
  };
}

const coreSections: { id: string; title: string; key: keyof Pick<Project, 'problem' | 'systemContext' | 'technicalContribution' | 'architecture' | 'constraints' | 'implementation' | 'validation' | 'outcome'> }[] = [
  { id: "problem", title: "Problem", key: "problem" },
  { id: "system-context", title: "System Context", key: "systemContext" },
  { id: "technical-contribution", title: "Technical Contribution", key: "technicalContribution" },
  { id: "architecture", title: "Architecture", key: "architecture" },
  { id: "constraints", title: "Constraints", key: "constraints" },
  { id: "implementation", title: "Implementation", key: "implementation" },
  { id: "validation", title: "Validation", key: "validation" },
  { id: "outcome", title: "Outcome", key: "outcome" },
];

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

const hasMetrics = !!project.metrics?.length;
   const hasArtifacts = !!project.artifacts?.length;
   const hasLessons = !!project.lessonsLearned;
   const hasLimitations = !!project.knownLimitations;
   const hasNextWork = !!project.nextWork;
   const hasCoverImage = !!project.coverImage;
   const hasMyContribution = !!project.myContribution;
   const hasTeamContribution = !!project.teamContribution;

   const tocItems = [
     ...coreSections,
     ...(hasMyContribution ? [{ id: "my-contribution", title: "My Contribution" }] : []),
     ...(hasTeamContribution ? [{ id: "team-contribution", title: "Team Contribution" }] : []),
     ...(hasMetrics ? [{ id: "metrics", title: "Metrics" }] : []),
     ...(hasArtifacts ? [{ id: "artifacts", title: "Artifacts" }] : []),
     ...(hasLessons ? [{ id: "lessons-learned", title: "Lessons Learned" }] : []),
     ...(hasLimitations ? [{ id: "known-limitations", title: "Known Limitations" }] : []),
     ...(hasNextWork ? [{ id: "next-work", title: "Next Work" }] : []),
   ];

  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1 pt-24">
<ProjectDetailContent 
           project={project} 
           tocItems={tocItems} 
           hasCoverImage={hasCoverImage}
           hasMetrics={hasMetrics}
           hasArtifacts={hasArtifacts}
           hasLessons={hasLessons}
           hasLimitations={hasLimitations}
           hasNextWork={hasNextWork}
           hasMyContribution={hasMyContribution}
           hasTeamContribution={hasTeamContribution}
         />
      </main>
      <Footer />
    </>
  );
}