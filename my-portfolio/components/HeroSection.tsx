"use client";

import Image from "next/image";
import { ArrowDown, Download, Mail, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { useLenisScroll } from "./LenisProvider";

const PHOTO_SRC = "/images/gokul.png";
const CV_SRC = "/Gokul_Gopan_CV.pdf";

export function HeroSection() {
  const { scrollTo } = useLenisScroll();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0c0c0e] pt-[68px]"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-white/[0.08]">
        {/* Left Column: Bold Uppercase Headline, Bio, CTAs, Metadata */}
        <div className="flex flex-col justify-between px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Software Engineer · Full Stack Developer
            </p>

            <h1 className="text-4xl font-bold uppercase leading-[1.03] tracking-[-0.03em] text-foreground sm:text-5xl xl:text-[3.6rem]">
              Crafting Scalable Web &amp; Cloud Systems With Precision.
            </h1>

            <p className="mt-6 max-w-xl text-xs leading-[1.75] tracking-[0.04em] text-muted uppercase sm:text-[13px]">
              Gokul Gopan — Full Stack Engineer with 3.8+ years of experience &amp;
              6+ outsourcing projects. Specializing in Python, Django, FastAPI,
              Angular, Next.js, and AWS cloud deployments.
            </p>

            {/* Primary & Secondary Pill Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo("#projects")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#0c0c0e] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                <span>Explore Work</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>

              <a
                href={CV_SRC}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.03] px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.06]"
              >
                <span>Download CV</span>
                <Download className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Bottom Hairline Metadata & Social Row */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              3.8+ Yrs Exp <span className="mx-2 text-white/25">•</span> 6+
              Outsourcing <span className="mx-2 text-white/25">•</span> Europe
              &amp; UAE Open
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com/Gokulgopan01"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="text-muted transition-colors hover:text-foreground"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/in/gokul-gopan-022b95235"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="text-muted transition-colors hover:text-foreground"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href="mailto:gokulmittu01@gmail.com"
                aria-label="Email Gokul Gopan"
                className="text-muted transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Dark Architectural Stage with Portrait & Layered Cards */}
        <div className="bg-arch-grid relative flex min-h-[460px] items-center justify-center overflow-hidden px-6 py-14 sm:px-10 lg:min-h-[600px]">
          {/* Soft warm copper ambient glow behind centerpiece */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[110px]"
          />

          <div className="relative flex w-full max-w-[460px] items-center justify-center">
            {/* Main Centerpiece Dark Showcase Card */}
            <div className="relative h-[400px] w-[280px] overflow-hidden rounded-[28px] border border-white/[0.12] bg-gradient-to-b from-[#18181d] to-[#0e0e11] shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:h-[440px] sm:w-[310px]">
              {/* Top status bar inside card */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/90">
                  Gokul Gopan
                </span>
                <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_#d98245]" />
              </div>

              {/* Portrait sitting cleanly inside dark card */}
              <div className="relative h-[calc(100%-44px)] w-full">
                <Image
                  src={PHOTO_SRC}
                  alt="Gokul Gopan — Software Engineer & Full Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 640px) 280px, 310px"
                  className="object-cover object-top brightness-[0.96] contrast-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0e0e11] via-[#0e0e11]/60 to-transparent"
                />
              </div>
            </div>

            {/* Floating Bottom-Left Glass Card (matching reference) */}
            <button
              type="button"
              onClick={() => scrollTo("#projects")}
              className="absolute -bottom-3 left-0 z-20 hidden sm:flex flex-col items-start rounded-2xl border border-white/[0.12] bg-[#141418]/90 px-4 py-3.5 text-left backdrop-blur-md shadow-[0_16px_40px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                Selected Work:
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-foreground">
                Tail Cart <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                Django · Angular · AWS
              </span>
            </button>

            {/* Floating Top-Right Glass Card (matching reference) */}
            <div className="absolute right-0 top-10 z-20 hidden sm:flex flex-col rounded-2xl border border-white/[0.12] bg-[#141418]/90 px-4 py-3.5 backdrop-blur-md shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                Core Stack
              </span>
              <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                Python · FastAPI · Next.js
              </span>
              <span className="mt-1.5 h-[2px] w-12 rounded-full bg-accent/80" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
