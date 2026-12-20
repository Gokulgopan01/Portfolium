"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:gokulmittu01@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-[#0c0c0e]">
      {/* Top Architectural Header Strip */}
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-4 sm:gap-4 sm:px-10 sm:py-5 lg:px-14">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
            Contact &amp; Inquiries
          </span>
          <span className="font-mono text-xs text-muted">(05)</span>
        </div>

        <span className="rounded-full border border-white/[0.09] bg-white/[0.02] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          STATUS // AVAILABLE
        </span>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent sm:text-[11px] sm:tracking-[0.16em]">
                Get In Touch
              </p>
              <h2 className="mt-2.5 text-[1.75rem] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-foreground sm:mt-3 sm:text-4xl">
                Let&apos;s Build Something{" "}
                <span className="text-accent">Impactful.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Available for full-time software engineering roles (open to
                relocation in Europe &amp; the UAE) and select full-stack
                outsourcing engagements.
              </p>

              <div className="mt-7 space-y-3.5 sm:mt-8 sm:space-y-4">
                <a
                  href="mailto:gokulmittu01@gmail.com"
                  className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-accent sm:gap-3.5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#141417] text-accent">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="break-all">gokulmittu01@gmail.com</span>
                </a>

                <a
                  href="tel:+919072239489"
                  className="flex items-center gap-3 text-sm text-foreground transition-colors hover:text-accent sm:gap-3.5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#141417] text-accent">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>+91 9072239489</span>
                </a>

                <div className="flex items-center gap-3 text-sm text-muted sm:gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#141417] text-accent">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>Kerala, India · Open to Europe &amp; UAE</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/Gokulgopan01"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#141417] px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/gokul-gopan-022b95235"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#141417] px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right: Quick Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.09] bg-[#141417] p-5 sm:p-8 lg:p-9"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted sm:text-[11px]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#0c0c0e] px-4 py-3 text-sm text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted sm:text-[11px]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#0c0c0e] px-4 py-3 text-sm text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
                  />
                </div>
              </div>

              <div className="mt-4 sm:mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted sm:text-[11px]"
                >
                  Project or Role Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, timeline, or opportunity..."
                  className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#0c0c0e] px-4 py-3 text-sm text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
                />
              </div>

              <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#0c0c0e] transition-all hover:-translate-y-0.5 hover:bg-white sm:w-auto"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send Message</span>
                </button>

                {submitted && (
                  <p className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium text-accent">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Opening your email client...</span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] py-7 sm:py-8">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-4 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-muted sm:flex-row sm:px-10 sm:text-left lg:px-14">
          <p>© 2026 Gokul Gopan. Crafted with Next.js &amp; Lenis.</p>
          <p>Software Engineer | Full Stack Developer</p>
        </div>
      </footer>
    </section>
  );
}
