"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, Cloud, Gauge, Laptop } from "lucide-react";
import { useLenisScroll } from "./LenisProvider";
import {
  AngularIcon,
  AwsIcon,
  DjangoIcon,
  DockerIcon,
  FastApiIcon,
  MongoIcon,
  MySqlIcon,
  PostgresIcon,
  PythonIcon,
} from "./TechIcons";

const WHAT_I_DO = [
  {
    index: "01",
    icon: Laptop,
    title: "Full-Stack Development",
    tags: "Python · Django · FastAPI · Angular",
  },
  {
    index: "02",
    icon: Cloud,
    title: "Cloud & DevOps",
    tags: "AWS · Docker · Jenkins · CI/CD",
  },
  {
    index: "03",
    icon: Gauge,
    title: "Scalable Solutions",
    tags: "REST APIs · Microservices · WebSockets",
  },
];

const TECH_STACK: { label: string; icon: ReactNode }[] = [
  { label: "Python", icon: <PythonIcon /> },
  { label: "Django", icon: <DjangoIcon /> },
  { label: "Angular", icon: <AngularIcon /> },
  { label: "AWS", icon: <AwsIcon /> },
  { label: "Docker", icon: <DockerIcon /> },
  { label: "FastAPI", icon: <FastApiIcon /> },
  { label: "PostgreSQL", icon: <PostgresIcon /> },
  { label: "MySQL", icon: <MySqlIcon /> },
  { label: "MongoDB", icon: <MongoIcon /> },
];

// Plain text lists on purpose: easy for ATS parsers and recruiters to scan.
const SKILL_GROUPS = [
  { title: "Languages", items: ["Python", "JavaScript", "HTML5", "CSS3"] },
  {
    title: "Frameworks",
    items: ["Django", "FastAPI", "Angular", "Bootstrap", "Flask"],
  },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS EC2",
      "AWS Lightsail",
      "Jenkins",
      "Docker",
      "GitHub Actions",
      "CI/CD Pipelines",
    ],
  },
  {
    title: "Architecture",
    items: ["REST APIs", "WebSockets", "Microservices"],
  },
  {
    title: "Automation",
    items: ["Selenium", "Playwright", "BeautifulSoup", "PyAutoGUI"],
  },
  { title: "ML", items: ["Scikit-learn", "Pandas", "Matplotlib"] },
  { title: "Security", items: ["JWT", "RBAC", "OAuth2"] },
];

export function AboutSection() {
  const { scrollTo } = useLenisScroll();

  return (
    <section
      id="about"
      className="relative border-b border-white/[0.08] bg-[#0c0c0e]"
    >
      {/* Top Architectural Header Strip */}
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-4 sm:gap-4 sm:px-10 sm:py-5 lg:px-14">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
            About &amp; Capabilities
          </span>
          <span className="font-mono text-xs text-muted">(01)</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="rounded-full border border-white/[0.09] bg-white/[0.02] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            EXP // 3.8+ YRS
          </span>
          <span className="rounded-full border border-white/[0.09] bg-white/[0.02] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            CLIENTS // 6+ DELIVERED
          </span>
        </div>
      </div>

      {/* Row 1: Bio & Stats | What I Do */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 border-b border-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-white/[0.08]">
        {/* Left */}
        <div className="lg:col-span-7 flex flex-col justify-between px-4 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent sm:text-[11px] sm:tracking-[0.16em]">
              Engineering Profile
            </p>

            <h2 className="mt-3 text-[1.75rem] font-bold uppercase leading-[1.1] tracking-[-0.02em] text-foreground sm:mt-4 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
              Bridging Ideas With{" "}
              <span className="text-accent">Scalable Technology.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              I&apos;m Gokul Gopan, a Python Full-Stack Software Engineer with
              3.8+ years of experience building, deploying, and scaling
              production web applications using Django, FastAPI, Angular,
              Next.js, and AWS. I design REST APIs, CI/CD pipelines, and
              automation systems that improve reliability and performance in
              high-traffic environments.
            </p>
          </div>

          {/* Stats Strip */}
          <div className="mt-8 grid grid-cols-2 gap-5 border-t border-white/[0.08] pt-6 sm:mt-10 sm:grid-cols-3 sm:gap-6 sm:pt-8">
            <div>
              <p className="font-mono text-xl font-bold text-foreground sm:text-2xl">
                3.8+
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted sm:text-[11px] sm:tracking-[0.12em]">
                Years Experience
              </p>
            </div>
            <div className="border-l border-white/[0.08] pl-5 sm:pl-6">
              <p className="font-mono text-xl font-bold text-foreground sm:text-2xl">6+</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted sm:text-[11px] sm:tracking-[0.12em]">
                Client Engagements
              </p>
            </div>
            <div className="col-span-2 border-t border-white/[0.08] pt-4 sm:col-span-1 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <p className="font-mono text-xl font-bold text-accent sm:text-2xl">
                AWS &amp; Docker
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted sm:text-[11px] sm:tracking-[0.12em]">
                Cloud Expertise
              </p>
            </div>
          </div>
        </div>

        {/* Right: What I Do */}
        <div className="lg:col-span-5 flex flex-col justify-between border-t border-white/[0.08] bg-[#101013] px-4 py-10 sm:px-10 sm:py-12 lg:border-t-0 lg:px-12 lg:py-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              What I Do
            </p>

            <ul className="mt-6 space-y-4">
              {WHAT_I_DO.map(({ index, icon: Icon, title, tags }) => (
                <li
                  key={title}
                  className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#141418] p-4 transition-colors duration-200 hover:border-accent/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold uppercase tracking-wide text-foreground">
                      <span className="mr-2 font-mono text-xs text-accent">
                        {index} /
                      </span>
                      {title}
                    </p>
                    <p className="mt-1 font-mono text-[11px] tracking-wide text-muted">
                      {tags}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => scrollTo("#projects")}
            className="mt-8 inline-flex w-fit cursor-pointer items-center gap-2.5 rounded-full bg-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#0c0c0e] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            <span>Explore My Work</span>
            <ArrowUpRight className="h-4 w-4 text-accent" />
          </button>
        </div>
      </div>

      {/* Row 2: Tech Stack Card + Technical Skills Grid */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 py-10 sm:gap-10 sm:px-10 sm:py-12 lg:grid-cols-[360px_1fr] lg:px-14 lg:py-16">
        {/* Core Tech Stack Card */}
        <div className="rounded-2xl border border-white/[0.09] bg-[#141417] p-6">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Core Tech Stack
            </h3>
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_#d98245]" />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {TECH_STACK.map(({ label, icon }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40"
              >
                <div className="flex h-9 items-center justify-center">
                  {icon}
                </div>
                <span className="font-mono text-[11px] text-muted">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills by Category */}
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Technical <span className="text-accent">Skills Matrix</span>
            </h3>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              8 Categories
            </span>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="border-b border-white/[0.08] pb-5"
              >
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  {group.title}
                </dt>
                <dd className="mt-2.5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-xs font-medium text-foreground/90 transition-colors hover:border-accent/45"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
