"use client";

import { useState } from "react";
import {
  ArrowRight,
  Award,
  Cloud,
  Code2,
  Database,
  Globe,
  Layers,
  Lightbulb,
  Users,
} from "lucide-react";

const HIGHLIGHTS = [
  { icon: Code2, lines: ["Full-Stack", "Development"] },
  { icon: Cloud, lines: ["Cloud &", "DevOps"] },
  { icon: Lightbulb, lines: ["Problem", "Solving"] },
  { icon: Users, lines: ["Team", "Collaboration"] },
];

const SKILL_GROUPS = [
  {
    title: "Backend & APIs",
    icon: Code2,
    items: [
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "Microservices",
      "JWT / RBAC / OAuth2",
    ],
  },
  {
    title: "Frontend Frameworks",
    icon: Layers,
    items: [
      "Angular",
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5 & CSS3",
    ],
  },
  {
    title: "Databases & Caching",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Query Optimization"],
  },
  {
    title: "Cloud, DevOps & ML",
    icon: Cloud,
    items: [
      "AWS (EC2, RDS, ALB, Lightsail)",
      "Docker",
      "Jenkins",
      "GitHub Actions",
      "CI/CD Pipelines",
      "Nginx & Linux",
      "Selenium & Playwright",
      "Scikit-learn & Pandas",
    ],
  },
];

export function AboutSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="about" className="relative bg-white py-16 lg:py-24">
      <div className="w-full px-6 lg:px-[6vw]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="font-serif text-xl text-accent">01.</span>
              <span className="h-px w-20 bg-accent/70" />
            </div>
            <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
              About <span className="text-accent">Me</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
              I&apos;m a Full Stack Software Engineer with 3+ years of
              experience building scalable web applications with Angular, Django
              and FastAPI. I manage AWS deployments, Docker and CI/CD pipelines,
              and build automation with Selenium, Playwright and AI/ML tools.
            </p>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="about-details"
              className="mt-7 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-accent/50 px-7 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
            >
              {open ? "Show Less" : "Know More"}
              <ArrowRight
                className={`h-4 w-4 transition-transform ${open ? "-rotate-90" : ""}`}
              />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-y-8 rounded-2xl border border-border/60 bg-surface/50 py-8 sm:grid-cols-4 lg:col-span-7">
            {HIGHLIGHTS.map(({ icon: Icon, lines }) => (
              <div
                key={lines.join(" ")}
                className="flex flex-col items-center px-3 text-center sm:border-l sm:border-border sm:first:border-l-0"
              >
                <Icon className="h-9 w-9 text-accent" strokeWidth={1.5} />
                <p className="mt-4 text-sm font-medium leading-relaxed text-foreground">
                  {lines[0]}
                  <br />
                  {lines[1]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div id="about-details" hidden={!open} className="mt-12">
          {/* Skills Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="rounded-2xl border border-border bg-background p-6 shadow-[0_4px_20px_rgba(26,26,26,0.02)] transition-all duration-200 hover:border-accent/45"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft/65 text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {group.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium text-foreground/85"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Highlights: Client Collaboration, Languages, Awards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-background p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-accent" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  Client Delivery &amp; Languages
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Experienced in leading client meetings, requirement discovery,
                Agile/Scrum sprints, and mentoring 6+ junior developers across
                6+ outsourcing engagements.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-foreground">
                  English — Professional
                </span>
                <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-foreground">
                  German — B1
                </span>
                <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-foreground">
                  Malayalam — Native
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-background p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Award className="h-4 w-4 text-accent" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  Recognition &amp; Education
                </h3>
              </div>
              <ul className="space-y-1.5 text-sm text-muted">
                <li>
                  <span className="font-medium text-foreground">
                    Engagement Champion (2025 &amp; 2026)
                  </span>{" "}
                  &amp; Newbie of the Quarter (2023)
                </li>
                <li>
                  <span className="font-medium text-foreground">
                    B.Sc. Computer Science
                  </span>{" "}
                  — IGNOU (2026 – Present)
                </li>
                <li>
                  <span className="font-medium text-foreground">
                    Diploma in Computer Engineering
                  </span>{" "}
                  — Govt. Polytechnic College, Neyyattinkara
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
