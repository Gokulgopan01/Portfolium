import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";

interface TimelineItem {
  title: string;
  org: string;
  period?: string;
  location?: string;
  highlights?: string[];
}

const EXPERIENCES: TimelineItem[] = [
  {
    title: "Senior Support Engineer",
    org: "Ecesis Technologies",
    period: "Mar 2026 – Present",
    location: "Kerala, India",
    highlights: [
      "Architected and led production deployment strategy for multiple internal and client-facing applications, improving release reliability across environments.",
      "Designed and managed AWS cloud infrastructure (EC2, RDS, Load Balancers) to support scalable, highly available applications.",
      "Partnered with cross-functional engineering teams to build automation systems and scalable web applications, driving technical decisions during client-facing project delivery.",
    ],
  },
  {
    title: "Software Support Engineer",
    org: "Ecesis Technologies",
    period: "Mar 2024 – Mar 2026",
    location: "Kerala, India",
    highlights: [
      "Engineered and led deployment and release architecture for production applications using AWS EC2, RDS, and Jenkins, improving deployment reliability.",
      "Built and scaled full-stack web applications serving 1,000+ daily users, powering core business and automation workflows.",
      "Designed CI/CD pipelines that cut manual deployment effort and accelerated feature delivery across development and production environments.",
      "Developed revenue-generating automation features adopted in customer-facing products, contributing to increased company revenue.",
      "Implemented JWT authentication and role-based access control (RBAC) across production services, strengthening application security.",
    ],
  },
  {
    title: "Junior Support Engineer",
    org: "Ecesis Technologies",
    period: "Mar 2023 – Mar 2024",
    location: "Kerala, India",
    highlights: [
      "Built scalable full-stack applications with Django, Angular, and MySQL to power internal business operations.",
      "Engineered Selenium-based automation tooling that cut repetitive manual work by 60%.",
      "Diagnosed and fixed functional and performance issues, raising internal product quality metrics from 62% to 92% using Playwright automation.",
      "Collaborated with senior engineers to optimize backend APIs and database queries, accelerating feature delivery.",
    ],
  },
  {
    title: "Full Stack Intern",
    org: "One Team Solutions",
    period: "Sep 2022 – Feb 2023",
    location: "Kerala, India",
    highlights: [
      "Developed responsive web interfaces using Django and Angular.",
      "Improved application performance by refining frontend components and database queries, reducing page load time.",
      "Assisted in backend development, API integration, and database management for web applications.",
    ],
  },
];

const EDUCATION: TimelineItem[] = [
  {
    title: "B.Sc. Computer Science",
    org: "IGNOU",
    period: "2026 – Present",
  },
  {
    title: "Diploma in Computer Engineering",
    org: "Govt. Polytechnic College, Neyyattinkara",
    location: "Kerala, India",
  },
];

function Timeline({
  items,
  icon: Icon,
  highlightFirst,
}: {
  items: TimelineItem[];
  icon: typeof Briefcase;
  highlightFirst?: boolean;
}) {
  return (
    <div className="relative space-y-5 before:absolute before:bottom-3 before:left-[13px] before:top-3 before:w-[1.5px] before:bg-gradient-to-b before:from-accent before:via-white/[0.12] before:to-transparent sm:space-y-6 sm:before:left-[15px] md:before:left-[19px]">
      {items.map((item, index) => {
        const current = highlightFirst && index === 0;
        const number = String(index + 1).padStart(2, "0");

        return (
          <div
            key={`${item.title}-${item.org}`}
            className="relative pl-9 sm:pl-11 md:pl-14"
          >
            {/* Timeline marker */}
            <span
              className={`absolute left-0 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border sm:h-8 sm:w-8 md:h-10 md:w-10 ${
                current
                  ? "border-accent bg-accent text-[#0c0c0e] shadow-[0_0_0_4px_rgba(217,130,69,0.18)]"
                  : "border-white/[0.14] bg-[#141417] text-accent"
              }`}
            >
              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>

            <div className="rounded-2xl border border-white/[0.09] bg-[#141417] p-4 transition-all duration-300 hover:border-accent/45 sm:p-6 lg:p-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <h3 className="text-base font-bold uppercase tracking-wide text-foreground sm:text-lg lg:text-xl">
                      <span className="mr-2 font-mono text-sm text-accent">
                        {number} /
                      </span>
                      {item.title}
                    </h3>
                    {current && (
                      <span className="rounded-full border border-accent/40 bg-accent/15 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-accent">
                    {item.org}
                  </p>
                </div>

                {(item.period || item.location) && (
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    {item.period && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1">
                        <Calendar className="h-3.5 w-3.5 text-accent" />
                        {item.period}
                      </span>
                    )}
                    {item.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-accent" />
                        {item.location}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {item.highlights && (
                <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-muted">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ExperienceSection() {
  const expCount = String(EXPERIENCES.length).padStart(2, "0");

  return (
    <section
      id="experience"
      className="relative border-b border-white/[0.08] bg-[#0c0c0e]"
    >
      {/* Top Architectural Header Strip */}
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-4 sm:gap-4 sm:px-10 sm:py-5 lg:px-14">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
            Career Journey
          </span>
          <span className="font-mono text-xs text-muted">({expCount})</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="rounded-full border border-white/[0.09] bg-white/[0.02] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            2022 – PRESENT
          </span>
          <span className="rounded-full border border-white/[0.09] bg-white/[0.02] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            KERALA // INDIA
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
        <div className="mb-8 sm:mb-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent sm:text-[11px] sm:tracking-[0.16em]">
            Professional Timeline
          </p>
          <h2 className="mt-2.5 text-[1.75rem] font-bold uppercase tracking-[-0.02em] text-foreground sm:mt-3 sm:text-4xl lg:text-[2.75rem]">
            Work <span className="text-accent">Experience.</span>
          </h2>
        </div>

        <Timeline items={EXPERIENCES} icon={Briefcase} highlightFirst />

        <div className="mb-8 mt-16 border-t border-white/[0.08] pt-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            Academic Background
          </p>
          <h2 className="mt-3 text-2xl font-bold uppercase tracking-[-0.02em] text-foreground sm:text-3xl">
            <span className="text-accent">Education.</span>
          </h2>
        </div>

        <Timeline items={EDUCATION} icon={GraduationCap} />
      </div>
    </section>
  );
}
