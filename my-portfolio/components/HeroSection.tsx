"use client";

import Image from "next/image";
import { ArrowRight, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { useLenisScroll } from "./LenisProvider";

// Use a background-removed (transparent) PNG here: public/images/gokul-cutout.png
const PHOTO_SRC = "/images/gokul.png";
// Put your resume here: public/Gokul_Gopan_CV.pdf
const CV_SRC = "/Gokul_Gopan_CV.pdf";

const socialClass =
  "text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:text-accent";

export function HeroSection() {
  const { scrollTo } = useLenisScroll();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-24 lg:flex lg:min-h-screen"
    >
      {/* Soft cream colour tucked behind the portrait (not full screen height) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[340px] w-[85%] rounded-tl-[100%] bg-surface/40 sm:h-[430px] sm:w-[70%] lg:h-[60%] lg:max-h-[520px] lg:w-[42%] lg:rounded-tl-[85%_95%]"
      />
      {/* Subtle thin gold arc behind shoulder */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] right-[16%] hidden h-[360px] w-[360px] rounded-full border border-accent/20 lg:block"
      />

      <div className="relative grid w-full grid-cols-1 px-6 lg:grid-cols-2 lg:px-[6vw]">
        {/* Left: intro */}
        <div className="relative z-10 flex flex-col items-start justify-center py-12">
          <div className="mb-3 flex items-center gap-4">
            <span className="text-lg text-foreground">Hi, I&apos;m</span>
            <span className="h-px w-24 bg-accent/70" />
          </div>

          <h1 className="font-serif text-6xl font-medium leading-none tracking-tight text-foreground sm:text-7xl lg:text-[5.25rem] lg:whitespace-nowrap">
            Gokul <span className="text-accent">Gopan</span>
          </h1>

          <p className="mt-5 text-xl text-foreground sm:text-2xl">
            Python Full-Stack Software Engineer
          </p>

          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            I build scalable web applications and contribute to innovative
            solutions using Python, Angular and Cloud technologies.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo("#projects")}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={CV_SRC}
              download
              className="inline-flex items-center gap-2.5 rounded-full border border-accent/50 bg-white px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
            >
              Download CV
              <Download className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-9 flex items-center gap-6">
            <a
              href="https://github.com/Gokulgopan01"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className={socialClass}
            >
              <GitHubIcon className="h-6 w-6" />
            </a>
            <a
              href="https://linkedin.com/in/gokul-gopan-022b95235"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className={socialClass}
            >
              <LinkedInIcon className="h-6 w-6" />
            </a>
            <a
              href="mailto:gokulmittu01@gmail.com"
              aria-label="Email Gokul Gopan"
              className={socialClass}
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>

        {/* Right: portrait, sitting on the bottom edge */}
        <div className="relative flex items-end justify-center">
          <Image
            src={PHOTO_SRC}
            alt="Gokul Gopan, Python Full-Stack Software Engineer"
            width={900}
            height={1100}
            priority
            sizes="(max-width: 1024px) 100vw, 600px"
            className="relative h-[420px] w-auto max-w-full object-contain object-bottom [mask-image:linear-gradient(to_right,black_85%,transparent)] sm:h-[520px] lg:h-[min(82vh,720px)]"
          />
        </div>
      </div>
    </section>
  );
}