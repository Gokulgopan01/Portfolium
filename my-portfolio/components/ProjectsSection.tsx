import { ArrowUpRight, Layers } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";

interface ProjectItem {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  github?: string;
  live?: string;
  badge: string;
}

const PROJECTS: ProjectItem[] = [
  {
    title: "Tail Cart",
    subtitle: "Full-Stack E-Commerce Platform",
    badge: "Featured",
    description:
      "Production e-commerce platform with authentication, product browsing, cart, wishlist, checkout, and real-time order notifications.",
    highlights: [
      "Real-time order updates via WebSockets reducing latency by 45%",
      "35% faster API responses using query optimization & lean payloads",
      "Backend deployed on AWS EC2 + RDS + Load Balancer; frontend on Vercel",
    ],
    stack: ["Angular", "Django REST Framework", "MySQL", "WebSockets", "AWS EC2/RDS"],
    github: "https://github.com/Gokulgopan01/Tail-Cart-frontend",
    live: "https://tailcart.vercel.app",
  },
  {
    title: "Solvers Global",
    subtitle: "Overseas Consultancy Platform (2025)",
    badge: "Client Delivery",
    description:
      "High-concurrency consultancy web platform built for an overseas education and advisory client with async APIs and strict security.",
    highlights: [
      "Async FastAPI + AioMySQL cut response time from 320ms to 180ms under 100+ concurrent requests",
      "Secured with JWT authentication, RBAC, and API rate limiting",
      "35% faster page load through caching, pagination, and lazy loading",
    ],
    stack: ["FastAPI", "AioMySQL", "JWT & RBAC", "Caching", "REST APIs"],
    github: "https://github.com/Gokulgopan01/Solverglobal",
    live: "https://solversglobal.in",
  },
  {
    title: "6+ Outsourcing & Client Platforms",
    subtitle: "End-to-End Full Stack & Cloud Solutions",
    badge: "Outsourcing",
    description:
      "Delivered 6+ independent client projects from initial stakeholder meetings and architecture planning through AWS deployment and CI/CD automation.",
    highlights: [
      "Led client requirement meetings, sprint demos, and technical architecture decisions",
      "Built multi-database backends across PostgreSQL, MySQL, and MongoDB",
      "Automated deployments with Docker, Jenkins, GitHub Actions, and Nginx",
    ],
    stack: ["Next.js", "Django", "FastAPI", "PostgreSQL", "MongoDB", "AWS & CI/CD"],
    github: "https://github.com/Gokulgopan01",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Selected Work
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Projects &amp; <span className="text-accent">Client Solutions</span>
            </h2>
          </div>
          <a
            href="https://github.com/Gokulgopan01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Explore all on GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col justify-between rounded-3xl border border-border bg-background p-7 shadow-[0_6px_28px_rgba(26,26,26,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/55 hover:shadow-[0_14px_36px_rgba(201,154,78,0.1)]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft/75 px-3 py-1 text-xs font-semibold text-foreground">
                    <Layers className="h-3 w-3 text-accent" />
                    {project.badge}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        <GitHubIcon className="h-4 w-4" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live site`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="font-serif text-2xl font-medium text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-border/70 pt-4 text-xs leading-relaxed text-foreground/80">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
