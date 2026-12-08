import { Briefcase, Calendar, MapPin } from "lucide-react";

const EXPERIENCES = [
  {
    role: "Software Engineer",
    company: "Ecesis Technologies",
    period: "Mar 2024 – Present",
    location: "Kerala, India",
    highlights: [
      "Built CI/CD pipelines with Jenkins and GitHub Actions for 3+ applications, reducing deployment time from 30 min to 8 min and eliminating manual release steps.",
      "Engineered and led deployment/release architecture for production apps using AWS EC2, RDS, and Jenkins.",
      "Managed AWS infrastructure (EC2, RDS, Application Load Balancer, Nginx) for 8+ production apps supporting 1,000+ concurrent users with 99.9% uptime.",
      "Built and deployed ML models in Python (Scikit-learn, Pandas) for image recognition and analytics prediction, achieving 90% accuracy via REST APIs.",
    ],
  },
  {
    role: "Software Engineer Trainee",
    company: "Ecesis Technologies",
    period: "Mar 2023 – Mar 2024",
    location: "Kerala, India",
    highlights: [
      "Developed full-stack applications with Django, Angular, and MySQL serving 1,000+ daily users across internal business and automation workflows.",
      "Built Python & Selenium automation features for customer-facing products, cutting manual effort by 60%.",
      "Implemented JWT authentication and RBAC across 6 production services, enforcing access for 5+ user roles.",
      "Automated voicemail-to-email conversion and internal data updates, saving ~10 hours of manual work per week.",
    ],
  },
  {
    role: "Full Stack Intern",
    company: "One Team Solutions",
    period: "Sep 2022 – Feb 2023",
    location: "Kerala, India",
    highlights: [
      "Developed 8 modules for a customer-facing web application using Django, MySQL, and Angular over 6 months.",
      "Built responsive Angular UIs (TypeScript, HTML5, CSS3) integrated with REST APIs across mobile and desktop.",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative border-t border-border/70 bg-surface/35 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Career Journey
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Work <span className="text-accent">Experience</span>
          </h2>
        </div>

        <div className="relative space-y-8 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-border md:before:left-[19px]">
          {EXPERIENCES.map((exp, index) => (
            <div key={`${exp.role}-${exp.period}`} className="relative pl-11 md:pl-14">
              {/* Timeline marker */}
              <span
                className={`absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center rounded-full border md:h-10 md:w-10 ${
                  index === 0
                    ? "border-accent bg-accent text-white shadow-[0_0_0_5px_rgba(201,154,78,0.16)]"
                    : "border-accent/45 bg-background text-accent"
                }`}
              >
                <Briefcase className="h-4 w-4" />
              </span>

              <div className="rounded-2xl border border-border bg-background p-6 sm:p-7 shadow-[0_4px_20px_rgba(26,26,26,0.02)]">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-accent">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1">
                      <Calendar className="h-3.5 w-3.5 text-accent" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-accent" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
