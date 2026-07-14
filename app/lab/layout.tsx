import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alpha Science Lab | MD Monjurul Islam Bhuiyan",
  description: "Research-driven engineering platform for hardware-software experimentation.",
};

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
