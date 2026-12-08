"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
} from "lucide-react";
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
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Get In Touch
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                Let&apos;s build something{" "}
                <span className="text-accent">impactful</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Available for full-time software engineering roles (open to
                relocation in Europe &amp; the UAE) and select full-stack
                outsourcing engagements.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="mailto:gokulmittu01@gmail.com"
                  className="flex items-center gap-3.5 text-sm text-foreground transition-colors hover:text-accent"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/70 text-accent">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>gokulmittu01@gmail.com</span>
                </a>

                <a
                  href="tel:+919072239489"
                  className="flex items-center gap-3.5 text-sm text-foreground transition-colors hover:text-accent"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/70 text-accent">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>+91 9072239489</span>
                </a>

                <div className="flex items-center gap-3.5 text-sm text-muted">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/70 text-accent">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>Kerala, India · Open to Europe &amp; UAE</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://github.com/Gokulgopan01"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/gokul-gopan-022b95235"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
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
              className="rounded-3xl border border-border bg-surface/40 p-7 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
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
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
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
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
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
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(201,154,78,0.25)] transition-all hover:-translate-y-0.5 hover:bg-accent-hover cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>

                {submitted && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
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
      <footer className="mt-20 border-t border-border/70 pt-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-muted sm:flex-row lg:px-10">
          <p>© 2026 Gokul Gopan. Crafted with Next.js &amp; Lenis.</p>
          <p>Software Engineer | Full Stack Developer</p>
        </div>
      </footer>
    </section>
  );
}
