"use client";

import Image from "next/image";
import { ArrowDown, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { useLenisScroll } from "./LenisProvider";

const PHOTO_SRC = "/images/gokul.png";
const CV_SRC = "/CV/Gokul_Gopan_Resume.pdf";

export function HeroSection() {
  const { scrollTo } = useLenisScroll();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0c0c0e] pt-[60px] sm:pt-[68px]"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-white/[0.08]">
        {/* Left Column: Bold Uppercase Headline, Bio, CTAs, Metadata */}
        <div className="flex flex-col justify-between px-4 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-20">
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.15em] text-accent sm:mb-5 sm:text-[11px] sm:tracking-[0.16em]">
              Software Engineer · Full Stack Developer
            </p>

            <h1 className="text-[1.95rem] font-bold uppercase leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl xl:text-[3.6rem] xl:leading-[1.03]">
              Crafting Scalable Web &amp; Cloud Systems With Precision.
            </h1>

            <p className="mt-5 max-w-xl text-xs leading-[1.7] tracking-[0.03em] text-muted uppercase sm:mt-6 sm:text-[13px] sm:leading-[1.75] sm:tracking-[0.04em]">
              Gokul Gopan — Full Stack Engineer with 3.8+ years of experience &amp;
              6+ outsourcing projects. Specializing in Python, Django, FastAPI,
              Angular, Next.js, and AWS cloud deployments.
            </p>

            {/* Primary & Secondary Pill Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo("#projects")}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#0c0c0e] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white sm:w-auto"
              >
                <span>Explore Work</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>

              <a
                href={CV_SRC}
                download="Gokul_Gopan_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.03] px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.06] sm:w-auto"
              >
                <span>Download CV</span>
                <Download className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Bottom Hairline Metadata & Social Row */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-5 sm:mt-14 sm:flex-row sm:items-center sm:pt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted sm:text-[11px] sm:tracking-[0.12em]">
              3.8+ Yrs Exp <span className="mx-1.5 text-white/25 sm:mx-2">•</span>{" "}
              6+ Outsourcing{" "}
              <span className="mx-1.5 text-white/25 sm:mx-2">•</span> Europe
              &amp; UAE Open
            </p>

            <div className="flex items-center gap-5 sm:gap-4">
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

        {/* Right Column: Direct Cutout Portrait on Dark Architectural Grid */}
        <div className="bg-arch-grid relative flex min-h-[340px] items-end justify-center overflow-hidden border-t border-white/[0.08] px-4 pt-6 sm:min-h-[480px] sm:px-10 sm:pt-10 lg:min-h-[600px] lg:border-t-0">
          {/* Soft warm copper ambient glow behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[90px] sm:h-[380px] sm:w-[380px] sm:blur-[120px]"
          />

          <Image
            src={PHOTO_SRC}
            alt="Gokul Gopan — Software Engineer & Full Stack Developer"
            width={900}
            height={1100}
            priority
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 560px"
            className="relative z-10 h-[320px] w-auto max-w-full object-contain object-bottom sm:h-[460px] lg:h-[min(82vh,620px)]"
          />
        </div>
      </div>
    </section>
  );
}
