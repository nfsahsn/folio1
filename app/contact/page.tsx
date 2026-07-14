"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/components/ui/motion-variants";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters long"),
  honeypot: z.string().max(0).optional(),
});

type ContactFormData = z.infer<typeof contactSchema> & { honeypot?: string };

export default function ContactPage() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("loading");
    setStatusMessage("Submitting your message...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to send message");

      setSubmitStatus("success");
      setStatusMessage("Thank you! Your message has been sent successfully.");
      reset();
    } catch (err) {
      setSubmitStatus("error");
      setStatusMessage("An error occurred. Please try again later.");
    }
  };

  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1 pt-24">
        <section className="py-24 px-6 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
            aria-hidden="true"
          />
          <div className="max-w-[1200px] mx-auto relative">
            <h1 id="contact-heading" className="text-heading-lg font-bold mb-6 scroll-mt-24">
              Let's Build Serious Engineering Systems
            </h1>
            <p className="text-body-lg text-text-secondary mb-12 max-w-2xl">
              I am open to FPGA, RTL, embedded systems, robotics, edge AI, research, and hardware-software engineering opportunities.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <motion.div className="lg:col-span-7" variants={staggerContainer} initial="hidden" animate="visible">
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {submitStatus !== "idle" && (
                    <div
                      role="alert"
                      className={`p-4 rounded-lg text-body-sm font-medium ${
                        submitStatus === "success"
                          ? "bg-accent-primary-muted border border-accent-primary text-text-primary"
                          : submitStatus === "error"
                          ? "bg-status-error/10 border border-status-error text-status-error"
                          : "bg-bg-secondary border border-border-subtle text-text-secondary"
                      }`}
                    >
                      {statusMessage}
                    </div>
                  )}

                  <motion.div variants={staggerItem}>
                    <label htmlFor="name" className="block text-body-sm font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      {...register("name")}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className="w-full h-12 px-4 bg-bg-surface border border-border-default rounded-lg text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-primary"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <span id="name-error" className="text-caption text-status-error mt-1 block">
                        {errors.name.message}
                      </span>
                    )}
                  </motion.div>

                  <motion.div variants={staggerItem}>
                    <label htmlFor="email" className="block text-body-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      {...register("email")}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className="w-full h-12 px-4 bg-bg-surface border border-border-default rounded-lg text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-primary"
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <span id="email-error" className="text-caption text-status-error mt-1 block">
                        {errors.email.message}
                      </span>
                    )}
                  </motion.div>

                  <motion.div variants={staggerItem}>
                    <label htmlFor="subject" className="block text-body-sm font-medium mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      {...register("subject")}
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      className="w-full h-12 px-4 bg-bg-surface border border-border-default rounded-lg text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-primary"
                      placeholder="Discussion topic"
                    />
                    {errors.subject && (
                      <span id="subject-error" className="text-caption text-status-error mt-1 block">
                        {errors.subject.message}
                      </span>
                    )}
                  </motion.div>

<motion.div variants={staggerItem}>
                     <label htmlFor="message" className="block text-body-sm font-medium mb-2">
                       Message
                     </label>
                     <textarea
                       id="message"
                       {...register("message")}
                       aria-invalid={!!errors.message}
                       aria-describedby={errors.message ? "message-error" : undefined}
                       rows={6}
                       className="w-full px-4 py-3 bg-bg-surface border border-border-default rounded-lg text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-primary resize-none"
                       placeholder="What engineering challenge are you working on?"
                     />
                     {errors.message && (
                       <span id="message-error" className="text-caption text-status-error mt-1 block">
                         {errors.message.message}
                       </span>
                     )}
                   </motion.div>

                   <input type="text" tabIndex={-1} autoComplete="off" style={{ display: "none" }} {...register("honeypot")} />

                   <motion.div variants={staggerItem}>
                    <button
                      type="submit"
                      disabled={submitStatus === "loading"}
                      className="px-8 py-3 text-body-md text-bg-primary bg-accent-primary rounded-lg hover:bg-[#85CC00] disabled:bg-bg-tertiary disabled:text-text-disabled transition-all duration-200 cursor-pointer"
                    >
                      {submitStatus === "loading" ? "Sending..." : "Send Message"}
                    </button>
                  </motion.div>
                </form>
              </motion.div>

              <motion.div className="lg:col-span-5" variants={staggerItem} initial="hidden" animate="visible">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-heading-sm font-semibold mb-4 uppercase">Response Time</h2>
                    <p className="text-body-md text-text-secondary mb-4">
                      I typically respond within 24 hours. For urgent matters, reach out via LinkedIn.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent-primary rounded-full" />
                        <span className="text-body-sm text-text-secondary">&lt;6h response on weekdays</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-status-warning rounded-full" />
                        <span className="text-body-sm text-text-secondary">Next business day on weekends</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-heading-sm font-semibold mb-4 uppercase">Open For</h2>
                    <ul className="space-y-2 text-body-sm text-text-secondary">
                      <li>FPGA/RTL engineering roles</li>
                      <li>Embedded systems development</li>
                      <li>ESP32/robotics projects</li>
                      <li>Edge AI deployment</li>
                      <li>RISC-V/open hardware research</li>
                      <li>Alpha Science Lab collaboration</li>
                    </ul>
                  </div>

                  <div>
                    <a
                      href="/resume.pdf"
                      download
                      className="inline-flex items-center justify-center px-6 py-3 text-body-md text-text-primary border border-border-default rounded-lg hover:bg-bg-tertiary transition-all duration-200"
                    >
                      Download Resume (PDF)
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}