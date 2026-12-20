import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Database,
  Layers,
  Link2,
  Server,
  Sparkles,
  Table2,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import {
  AngularIcon,
  AwsIcon,
  DjangoIcon,
  FastApiIcon,
  MongoIcon,
  PostgresIcon,
  PythonIcon,
} from "./TechIcons";

/* ---------- Small tech icons ---------- */

function NextIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="20" fill="#18181b" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      <path
        d="M17 33V15h2.600l11.400 15.500V15H33v18h-2.500L19.200 17.800V33H17Z"
        fill="#fff"
      />
    </svg>
  );
}

function MlIcon() {
  return (
    <Brain
      className="text-accent"
      strokeWidth={1.6}
      aria-hidden="true"
    />
  );
}

function RdsIcon() {
  return <Server className="text-[#527fff]" strokeWidth={1.6} aria-hidden="true" />;
}

function SqlAlchemyIcon() {
  return <Database className="text-[#d73a49]" strokeWidth={1.6} aria-hidden="true" />;
}

function PandasIcon() {
  return <Table2 className="text-[#a78bfa]" strokeWidth={1.6} aria-hidden="true" />;
}

function LangChainIcon() {
  return <Link2 className="text-[#34d399]" strokeWidth={1.6} aria-hidden="true" />;
}

function SklearnIcon() {
  return <Sparkles className="text-[#f59e0b]" strokeWidth={1.6} aria-hidden="true" />;
}

function RedisIcon() {
  return <Layers className="text-[#ef4444]" strokeWidth={1.6} aria-hidden="true" />;
}

const TECH: Record<string, { label: string; node: ReactNode }> = {
  python: { label: "Python", node: <PythonIcon /> },
  django: { label: "Django", node: <DjangoIcon /> },
  fastapi: { label: "FastAPI", node: <FastApiIcon /> },
  angular: { label: "Angular", node: <AngularIcon /> },
  next: { label: "Next.js", node: <NextIcon /> },
  postgresql: { label: "PostgreSQL", node: <PostgresIcon /> },
  mongodb: { label: "MongoDB", node: <MongoIcon /> },
  aws: { label: "AWS", node: <AwsIcon /> },
  rds: { label: "AWS RDS", node: <RdsIcon /> },
  sqlalchemy: { label: "SQLAlchemy", node: <SqlAlchemyIcon /> },
  ml: { label: "Machine Learning", node: <MlIcon /> },
  pandas: { label: "Pandas", node: <PandasIcon /> },
  langchain: { label: "LangChain", node: <LangChainIcon /> },
  sklearn: { label: "Scikit-learn", node: <SklearnIcon /> },
  redis: { label: "Redis", node: <RedisIcon /> },
};

/* ---------- Project data ---------- */

type Tone = "light" | "gold" | "dark";

interface ProjectItem {
  title: string;
  description: string;
  highlight?: string;
  stack: (keyof typeof TECH)[];
  github?: string;
  live?: string;
  tone: Tone;
  mockTitle: string;
  /** Optional screenshot: drop a file in public/images/projects/ and set e.g. "/images/projects/tailcart.png" */
  image?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    title: "Solvers Global",
    description:
      "Full-stack overseas consultancy and immigration advisory platform engineered with Django, SQLAlchemy, and Angular. Deployed on AWS with Amazon RDS, JWT auth, and role-based access control.",
    highlight: "API response 320ms → 180ms under 100+ concurrent requests",
    stack: ["django", "rds", "aws", "sqlalchemy", "angular"],
    live: "https://www.solversglobal.in/",
    tone: "light",
    mockTitle: "Work Abroad. Build a Better Future.",
    image: "/images/Solvers.png",
  },
  {
    title: "Glowmyst",
    description:
      "Luxury jewellery and Kerala saree e-commerce storefront powered by an Angular frontend and asynchronous FastAPI + PostgreSQL backend for fast catalog filtering and smooth browsing.",
    stack: ["angular", "fastapi", "postgresql"],
    live: "https://glowmyst-inky.vercel.app/home",
    tone: "dark",
    mockTitle: "Timeless Jewellery, Trendy Sarees.",
    image: "/images/Glowmyst.png",
  },
  {
    title: "Dreamer",
    description:
      "Modern construction and real-estate web platform built with Next.js, FastAPI, and PostgreSQL on AWS—focused on high-speed SSR presentation, project inquiries, and cloud scalability.",
    stack: ["next", "fastapi", "postgresql", "aws"],
    github: "https://github.com/Gokulgopan01?tab=repositories",
    live: "https://dreamer-construction.vercel.app/",
    tone: "gold",
    mockTitle: "Build Your Dream Space.",
    image: "/images/Dreamer.png",
  },
  {
    title: "Ayurustic",
    description:
      "Ayurveda wellness and herbal care platform pairing a responsive Angular interface with a Django REST backend and MongoDB for flexible product catalog and order management.",
    stack: ["angular", "django", "mongodb"],
    github: "https://github.com/Gokulgopan01/Ayurustic_Frontend",
    live: "https://ayurustic-frontend.vercel.app",
    tone: "light",
    mockTitle: "Ancient Wellness. Modern Care.",
    image: "/images/ayurustic.jpg",
  },
  {
    title: "Stock-AI",
    description:
      "Intelligent stock market analysis and price-prediction platform built with Python, Pandas, Scikit-learn, and LangChain—combining ML forecasting models with AI-driven market insights.",
    stack: ["ml", "python", "pandas", "langchain", "sklearn"],
    github: "https://github.com/Gokulgopan01/Stock-AI",
    tone: "dark",
    mockTitle: "AAPL +2.48%",
    image: "/images/stock-ai.jpg",
  },
  {
    title: "Tail Cart",
    description:
      "Production e-commerce platform built with Angular and Django on AWS, leveraging Redis caching and WebSockets for cart, wishlist, checkout, and real-time order notifications.",
    highlight: "45% lower latency with WebSockets · 35% faster APIs",
    stack: ["angular", "django", "aws", "redis"],
    github: "https://github.com/Gokulgopan01/Tail-Cart-frontend",
    live: "https://tailcart.vercel.app/",
    tone: "gold",
    mockTitle: "Shop Smarter.",
    image: "/images/tailcart.png",
  },
];

const ALL_PROJECTS_URL = "https://github.com/Gokulgopan01?tab=repositories";

/* ---------- Preview frame (matching Selected Works card mockup) ---------- */

const TONE_GLOW: Record<Tone, string> = {
  light: "from-[#1c1c22] via-[#15151a] to-[#111114]",
  gold: "from-[#271b13] via-[#181412] to-[#101013]",
  dark: "from-[#17171c] via-[#121216] to-[#0c0c0e]",
};

function PreviewFrame({ project }: { project: ProjectItem }) {
  return (
    <div
      className={`relative mt-4 h-40 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br sm:mt-5 sm:h-44 ${TONE_GLOW[project.tone]}`}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 420px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="relative flex h-full w-full items-center justify-center p-4">
          {/* Subtle copper radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/15 blur-2xl"
          />

          {/* Mini Browser Mockup */}
          <div className="w-full rounded-lg border border-white/[0.1] bg-[#0c0c0e]/90 p-4 shadow-[0_14px_32px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:-translate-y-0.5">
            <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2">
              <div className="flex gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                {project.title}
              </span>
            </div>

            <p className="text-sm font-semibold tracking-tight text-foreground">
              {project.mockTitle}
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span className="h-1.5 w-14 rounded-full bg-accent/80" />
              <span className="h-1.5 w-20 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Card ---------- */

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const primary = project.live ?? project.github;
  const number = String(index + 1).padStart(2, "0");
  const stackLine = project.stack.map((k) => TECH[k].label).join(" · ");

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#141417] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:bg-[#17171b] sm:p-6">
      <div>
        {/* Card Header: 01 / PROJECT TITLE + Uppercase Mono Stack */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-semibold uppercase tracking-wide text-foreground">
              <span className="mr-1.5 font-mono text-sm text-accent">
                {number} /
              </span>
              {project.title}
            </h3>
            <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {stackLine}
            </p>
          </div>

          {primary && (
            <a
              href={primary}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        {/* Preview Window */}
        <PreviewFrame project={project} />

        {/* Description & Highlight */}
        <p className="mt-5 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        {project.highlight && (
          <p className="mt-2.5 font-mono text-[11px] leading-relaxed text-accent">
            {project.highlight}
          </p>
        )}
      </div>

      {/* Footer Actions & Tech Icons */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
        <div className="flex items-center gap-4">
          {primary && (
            <a
              href={primary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-foreground transition-colors hover:text-accent"
            >
              Explore
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="text-muted transition-colors hover:text-foreground"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          )}
        </div>

        <ul className="flex items-center gap-2.5" aria-label="Tech used">
          {project.stack.map((key) => {
            const tech = TECH[key];
            return (
              <li
                key={key}
                title={tech.label}
                className="inline-flex h-5 items-center [&_span]:h-5 [&_span]:w-auto [&_span]:text-[1rem] [&_svg]:h-4 [&_svg]:w-auto"
              >
                {tech.node}
                <span className="sr-only">{tech.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}

/* ---------- Section ---------- */

export function ProjectsSection() {
  const count = String(PROJECTS.length).padStart(2, "0");

  return (
    <section
      id="projects"
      className="relative border-b border-white/[0.08] bg-[#0c0c0e]"
    >
      {/* Top Architectural Header Strip (matching Selected Works reference) */}
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-4 sm:gap-4 sm:px-10 sm:py-5 lg:px-14">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
            Selected Works
          </span>
          <span className="font-mono text-xs text-muted">({count})</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="rounded-full border border-white/[0.09] bg-white/[0.02] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            FROM // 2024
          </span>
          <span className="rounded-full border border-white/[0.09] bg-white/[0.02] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            STACK // FULL-STACK
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
        {/* Intro Row */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent sm:text-[11px] sm:tracking-[0.16em]">
              Portfolio Archive
            </p>
            <h2 className="mt-2.5 text-[1.75rem] font-bold uppercase tracking-[-0.02em] text-foreground sm:mt-3 sm:text-4xl lg:text-[2.75rem]">
              Featured <span className="text-accent">Projects.</span>
            </h2>
          </div>

          <a
            href={ALL_PROJECTS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>View All Repositories</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
          </a>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
