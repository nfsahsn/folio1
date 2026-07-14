import { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { researchNotes } from "@/data/research";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://monjurul.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { url: "", priority: 1.0 },
    { url: "/work", priority: 0.9 },
    { url: "/research", priority: 0.8 },
    { url: "/lab", priority: 0.8 },
    { url: "/about", priority: 0.7 },
    { url: "/contact", priority: 0.6 },
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: new Date().toISOString().split("T")[0],
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));

  const projectEntries = projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: new Date().toISOString().split("T")[0],
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const researchEntries = researchNotes.map((note) => ({
    url: `${baseUrl}/research/${note.slug}`,
    lastModified: new Date().toISOString().split("T")[0],
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...projectEntries, ...researchEntries];
}
