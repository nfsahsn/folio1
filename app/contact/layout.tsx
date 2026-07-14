import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | MD Monjurul Islam Bhuiyan",
  description: "Get in touch for FPGA, embedded systems, and hardware-software roles.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
