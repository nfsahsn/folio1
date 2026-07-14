import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | MD Monjurul Islam Bhuiyan",
  description: "Learn about my engineering background, timeline, and philosophy.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
