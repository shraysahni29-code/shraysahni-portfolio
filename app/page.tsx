import { ContactForm } from "@/components/ContactForm";
import { Achievements } from "@/components/Achievements";
import { CaseStudies } from "@/components/CaseStudies";
import { Creations } from "@/components/Creations";
import { ResponsiveNavbar } from "@/components/ResponsiveNavbar";
import { ServiceCharges } from "@/components/ServiceCharges";
import { SkillsHighlights } from "@/components/SkillsHighlights";
import { AnimationObserver } from "@/components/AnimationObserver";
import Image from "next/image";
import { getMongoClientPromise } from "@/lib/mongodb";
import { isAdminAuthenticated } from "@/lib/admin-auth";

type ContactSubmissionPreview = {
  _id: { toString(): string };
  name?: string;
  email?: string;
  subject?: string;
  createdAt?: Date | string;
};

const experience = [
  {
    company: "Google",
    role: "Software Engineer",
    period: "10 years",
    description:
      "Built and operated high-scale backend services, partnered across product and infra teams, and shipped systems with measurable reliability and latency improvements.",
  },
  {
    company: "Amazon",
    role: "Software Engineer",
    period: "5 years",
    description:
      "Owned production services end-to-end, from design through operations, with a focus on resilient architecture and operational excellence.",
  },
] as const;

const projects = [
  {
    title: "High-Throughput Order Service",
    role: "Lead engineer · Backend + performance",
    metric: "p95 latency ↓ 38%",
    description:
      "Designed a resilient API layer for heavy traffic conditions and reduced p95 latency through query optimization and caching.",
    tech: ["Java", "MongoDB", "Distributed Systems"],
    caseStudyHref: "/case-studies/order-service",
    demo: "#",
    github: "#",
    process: [
      "Audited API bottlenecks and traced high-latency paths across the request lifecycle.",
      "Redesigned data-access patterns and added caching for high-frequency queries.",
    ],
    results: [
      "Reduced p95 latency by 38% under peak traffic.",
      "Improved service reliability during high-load windows.",
    ],
  },
  {
    title: "Wearable AI Assistant Prototype",
    role: "Product engineering · Prototype to validation",
    metric: "Task completion ↑",
    description:
      "Shipped context-aware UX flows for voice-first interactions and practical recommendation loops in a wearable concept.",
    tech: ["Python", "JavaScript", "System Design"],
    caseStudyHref: "/case-studies/wearable-ai-assistant",
    demo: "#",
    github: "#",
    process: [
      "Mapped user journeys for context-aware prompts and voice-first interactions.",
      "Built iterative prototypes with quick feedback loops from target users.",
    ],
    results: [
      "Delivered a testable prototype with measurable task-completion gains.",
      "Improved recommendation relevance through context-aware flow design.",
    ],
  },
  {
    title: "Data Platform Modernization",
    role: "Platform engineering · Data reliability",
    metric: "Freshness ↑ · trust ↑",
    description:
      "Standardized event pipelines and observability to improve freshness and trust in analytics across multiple teams.",
    tech: ["SQL", "Python", "Platform Engineering"],
    demo: "#",
    github: "#",
    process: [
      "Standardized event schemas and ingestion pipelines across teams.",
      "Set up data-quality checks and freshness monitoring alerts.",
    ],
    results: [
      "Improved analytics freshness and trust in reporting.",
      "Reduced data reconciliation effort for downstream teams.",
    ],
  },
  {
    title: "Real-Time Fraud Detection Pipeline",
    role: "Backend + streaming · Near real-time scoring",
    metric: "Minutes → seconds",
    description:
      "Built a streaming detection system to identify high-risk transactions in near real time with low-latency scoring.",
    tech: ["Python", "Kafka", "SQL", "Machine Learning"],
    demo: "#",
    github: "#",
    process: [
      "Designed event ingestion and stream-processing flow for transaction scoring.",
      "Implemented feature extraction and model inference with threshold-based alerting.",
    ],
    results: [
      "Reduced fraud detection delay from minutes to seconds.",
      "Improved precision of flagged transactions while limiting false positives.",
    ],
  },
  {
    title: "Customer Insights Dashboard",
    role: "Full-stack · Data + product enablement",
    metric: "Self-serve enabled",
    description:
      "Built a self-serve analytics dashboard for product and operations teams to explore customer behavior and key funnel metrics.",
    tech: ["React", "Next.js", "TypeScript", "SQL", "Data Visualization"],
    demo: "#",
    github: "#",
    process: [
      "Worked with stakeholders to identify the most important questions and KPIs.",
      "Designed efficient queries and caching strategies to keep dashboards responsive.",
    ],
    results: [
      "Enabled non-technical teams to answer most questions without engineering help.",
      "Improved visibility into funnel drop-offs and experimentation impact.",
    ],
  },
  {
    title: "Continuous Delivery Pipeline Modernization",
    role: "Developer productivity · CI/CD reliability",
    metric: "Deploy time ↓",
    description:
      "Redesigned CI/CD pipelines to make deployments more reliable, observable, and faster for multiple services.",
    tech: ["CI/CD", "Docker", "GitHub Actions", "Monitoring"],
    demo: "#",
    github: "#",
    process: [
      "Mapped existing deployment flows and pain points across services and teams.",
      "Introduced standardized pipeline templates with automated checks and rollbacks.",
    ],
    results: [
      "Reduced average deployment time and manual steps for engineers.",
      "Lowered the rate of deployment-related incidents and improved confidence to ship more often.",
    ],
  },
] as const;

const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Java", "Python", "Node.js", "SQL", "MongoDB"],
  },
  {
    title: "Tools",
    skills: ["Git", "Docker", "CI/CD", "System Design", "Observability"],
  },
] as const;

const valuePillars = [
  {
    title: "Build systems that scale",
    description: "Backend services, data flows, and APIs designed for reliability under real traffic.",
  },
  {
    title: "Ship with strong execution",
    description: "Clear ownership, pragmatic trade-offs, and delivery that teams can operate confidently.",
  },
  {
    title: "Make engineering measurable",
    description: "Obs-first mindset: dashboards, alerts, and metrics that prove impact.",
  },
] as const;

const languageTicker = [
  "Python",
  "JavaScript",
  "TypeScript",
  "Java",
  "C++",
  "SQL",
  "MongoDB",
  "HTML",
  "CSS",
  "Bash",
] as const;

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/shraysahni",
    icon: (
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.21.68-.48v-1.68c-2.77.6-3.35-1.18-3.35-1.18-.45-1.14-1.1-1.45-1.1-1.45-.9-.62.07-.6.07-.6 1 .07 1.52 1.02 1.52 1.02.88 1.52 2.32 1.08 2.88.83.09-.64.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.4-2 1.03-2.71-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.9-1.3 2.74-1.03 2.74-1.03.55 1.4.2 2.44.1 2.7.64.7 1.03 1.6 1.03 2.71 0 3.85-2.35 4.7-4.59 4.95.36.3.68.9.68 1.82v2.7c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shray-sahni/",
    icon: (
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M6.94 8.5H3.56V20h3.38V8.5Zm-1.69-5A1.96 1.96 0 1 0 5.24 7.4a1.96 1.96 0 0 0 .01-3.9ZM20 13.4c0-3.1-1.66-5.06-4.33-5.06-2 0-2.9 1.1-3.4 1.86V8.5H8.9V20h3.37v-6.2c0-1.64.31-3.23 2.34-3.23 2 0 2.03 1.87 2.03 3.33V20H20v-6.6Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/shraysahni/",
    icon: (
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm-.25 2.5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3h-9Zm10.25 1.75a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "https://x.com/shraysahni",
    icon: (
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M18.9 2H22l-6.78 7.75L23 22h-6.1l-4.78-6.25L6.65 22H3.5l7.25-8.3L1 2h6.26l4.3 5.7L18.9 2Zm-1.07 18h1.69L6.35 3.9H4.54L17.83 20Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/shray.sahni",
    icon: (
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.7-1.6h1.5V4.7c-.3 0-1.1-.1-2.2-.1-2.2 0-3.8 1.3-3.8 3.8V11H8v3h2.7v8h2.8Z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:shray.sahni@gmail.com",
    icon: (
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M3 6.75A2.75 2.75 0 0 1 5.75 4h12.5A2.75 2.75 0 0 1 21 6.75v10.5A2.75 2.75 0 0 1 18.25 20H5.75A2.75 2.75 0 0 1 3 17.25V6.75Zm2.17-.25L12 11.48 18.83 6.5H5.17Zm13.33 2.18-5.69 4.15a1.4 1.4 0 0 1-1.62 0L5.5 8.68v8.57c0 .14.11.25.25.25h12.5c.14 0 .25-.11.25-.25V8.68Z" />
      </svg>
    ),
  },
] as const;

const education = [
  {
    school: "Modern School, Vasant Vihar",
    degree: "High School",
    location: "New Delhi, India",
    details:
      "Built early foundations in mathematics, science, and computing through rigorous academic coursework.",
  },
  {
    school: "University of Oxford",
    degree: "MSc in Data Science",
    location: "United Kingdom",
    details:
      "Focused on statistical learning, machine learning systems, and data-intensive engineering.",
  },
  {
    school: "Saint Stephen's College",
    degree: "BSc in Software Engineering",
    location: "Delhi, India",
    details:
      "Built strong foundations in software architecture, algorithms, and engineering best practices.",
  },
  {
    school: "Doctoral Research Program",
    degree: "PhD in Computer Science",
    location: "Advanced Research Track",
    details:
      "Focused on large-scale distributed systems, reliable AI infrastructure, and production-grade optimization.",
  },
] as const;

const testimonials = [
  {
    quote:
      "Shray combines deep engineering rigor with product thinking. He consistently delivered scalable systems while keeping the team focused on measurable outcomes.",
    name: "Senior Engineering Manager",
    company: "Google",
  },
  {
    quote:
      "Strong ownership, clear communication, and reliable execution under pressure. A dependable engineer for critical backend initiatives.",
    name: "Principal Engineer",
    company: "Amazon",
  },
] as const;

const blogPosts = [
  {
    title: "Designing Backend Services for Reliability at Scale",
    summary:
      "Practical patterns for fault tolerance, graceful degradation, and operational visibility in production systems.",
    date: "March 2026",
    readTime: "7 min read",
  },
  {
    title: "From Feature Request to Production Rollout",
    summary:
      "A structured approach to turning product requirements into iterative engineering delivery without sacrificing quality.",
    date: "February 2026",
    readTime: "6 min read",
  },
  {
    title: "Engineering Habits That Improve Team Velocity",
    summary:
      "Small process and code-review habits that compound into faster delivery and more maintainable systems.",
    date: "January 2026",
    readTime: "5 min read",
  },
] as const;

const industryInsights = [
  {
    title: "AI in Production Is Moving Toward Reliability Metrics",
    insight:
      "Teams are increasingly evaluating AI features with uptime, latency, and failure recovery targets similar to core backend systems.",
  },
  {
    title: "Developer Experience Is Becoming a Business Lever",
    insight:
      "High-performing organizations invest in internal tooling and automation because it directly impacts delivery speed and quality.",
  },
  {
    title: "System Design Interviews Reflect Real-World Constraints",
    insight:
      "The strongest solutions now emphasize observability, cost control, and long-term operability over theoretical architectures.",
  },
] as const;

const pressMentions = [
  {
    publication: "Tech Product Weekly",
    title: "Engineering at Scale: Lessons from High-Growth Teams",
    blurb:
      "Featured for practical strategies on building reliable backend systems and driving measurable product outcomes.",
    year: "2026",
  },
  {
    publication: "AI Builders Journal",
    title: "Designing AI Features That Survive Production Reality",
    blurb:
      "Quoted on bridging research prototypes with production-grade reliability, observability, and user trust.",
    year: "2025",
  },
  {
    publication: "Modern Engineering Review",
    title: "Execution Habits of High-Impact Software Engineers",
    blurb:
      "Highlighted for cross-functional delivery approach, scalable architecture patterns, and team execution discipline.",
    year: "2025",
  },
] as const;

const passionProjects = [
  {
    title: "Open Source Dev Productivity Toolkit",
    type: "Personal Project",
    summary:
      "A lightweight set of CLI utilities to automate repetitive engineering workflows, release checks, and code quality routines.",
    focus: ["TypeScript", "CLI Tooling", "Developer Experience"],
  },
  {
    title: "AI Learning Companion",
    type: "Passion Work",
    summary:
      "A concept app that adapts learning paths using performance patterns and contextual prompts for deeper understanding.",
    focus: ["Python", "AI/ML", "Product Design"],
  },
  {
    title: "Systems Design Notes Platform",
    type: "Personal Project",
    summary:
      "A structured knowledge base for architecture patterns, trade-off analysis, and interview-oriented system design case studies.",
    focus: ["Next.js", "Knowledge Systems", "System Design"],
  },
] as const;

const visualStats = [
  { label: "Focus", value: "Backend + Systems" },
  { label: "Strength", value: "Reliability + Performance" },
  { label: "Style", value: "Product-first execution" },
] as const;

const previousCompanies = ["Google", "Amazon"] as const;

async function getRecentSubmissions(): Promise<ContactSubmissionPreview[]> {
  const client = await getMongoClientPromise();
  const db = client.db(process.env.MONGODB_DB || "portfolio");
  return db
    .collection<ContactSubmissionPreview>("contact_submissions")
    .find({})
    .sort({ createdAt: -1 })
    .limit(5)
    .toArray();
}

export default async function Home() {
  const adminAuthed = await isAdminAuthenticated();
  const recentSubmissions = adminAuthed ? await getRecentSubmissions() : [];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-slate-950 text-slate-100">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_8%,rgba(99,102,241,0.18),transparent_32%),radial-gradient(circle_at_88%_12%,rgba(56,189,248,0.12),transparent_28%),radial-gradient(circle_at_50%_92%,rgba(14,165,233,0.08),transparent_35%)]"
      />
      <ResponsiveNavbar />

      <main
        id="top"
        className="relative z-10 mx-auto w-full max-w-[88rem] px-2 py-14 sm:px-2.5 sm:py-18 lg:px-3"
      >
        <AnimationObserver />
        <section className="reveal">
          <div className="hero-load rounded-3xl border border-slate-800/90 bg-gradient-to-b from-slate-900/80 to-slate-900/60 p-8 shadow-[0_35px_90px_-50px_rgba(99,102,241,0.72)] sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-indigo-300">
                  Backend & Systems Engineer
                </p>
                <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl">
                  I build reliable, high-performanc systems—and ship them with product-level clarity.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300">
                  I’m Shray Sahni. I work on backend-heavy systems (APIs, data pipelines, platform reliability) and enjoy translating messy requirements into production software teams can operate with confidence.
                </p>
                <p className="mt-4 text-sm text-slate-300">
                  Based in India · Open to Senior Backend / Full‑Stack roles · Remote or hybrid.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-indigo-500 px-6 text-sm font-medium text-slate-50 transition hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                  >
                    View Projects
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-slate-700 px-6 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
                  >
                    Contact
                  </a>
                  <a
                    href="/Shray_Sahni_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 px-6 text-sm font-medium text-slate-200 transition hover:border-indigo-400 hover:text-indigo-200"
                  >
                    Download Resume
                  </a>
                </div>
              </div>
              <div className="mx-auto w-full max-w-xs sm:max-w-sm">
                <div className="media-frame hero-avatar overflow-hidden rounded-[2rem] border border-slate-700 bg-slate-900/90 p-2">
                  <Image
                    src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=900&q=80"
                    alt="Portrait of a man wearing futuristic smart glasses"
                    width={900}
                    height={1100}
                    className="media-image h-[23rem] w-full rounded-[1.5rem] object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="reveal pt-10">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-slate-400">
            <span className="text-slate-500">Previously at</span>
            <div className="flex flex-wrap gap-2">
              {previousCompanies.map((company) => (
                <span
                  key={company}
                  className="rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-[0.68rem] font-semibold text-slate-200"
                >
                  {company}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="reveal scroll-mt-24 pt-16">
          <h2 className="section-title">About</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            I specialize in backend-heavy systems, pragmatic system design, and dependable execution. I care about outcomes: lower latency, higher reliability, and software that stays easy to change after it ships.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {valuePillars.map((pillar) => (
              <article
                key={pillar.title}
                className="stagger-item hover-lift rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <h3 className="text-base font-semibold text-slate-100">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {experience.map((item) => (
              <article
                key={item.company}
                className="stagger-item hover-lift rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">{item.company}</h3>
                    <p className="text-sm text-slate-300">{item.role}</p>
                  </div>
                  <p className="text-sm font-medium text-indigo-300">{item.period}</p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="visual-showcase" className="reveal scroll-mt-24 pt-16">
          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70">
            <Image
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=90"
              alt="Futuristic engineering workspace with high-end displays"
              width={1800}
              height={900}
              className="h-[22rem] w-full object-cover sm:h-[26rem]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent" />
            <div className="absolute inset-0 flex items-end p-6 sm:p-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
                  Engineering Impact
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
                  Building high-performance systems with product-first execution.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  A blend of backend depth, scalable architecture, and polished product delivery across global platforms.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {visualStats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                <p className="text-xl font-semibold text-slate-100">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="reveal scroll-mt-24 pt-16">
          <h2 className="section-title">Featured Projects</h2>
          <p className="mt-3 max-w-3xl text-sm text-slate-400">
            Selected work with a clear problem statement, delivery process, and measurable outcomes.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="stagger-item hover-lift group flex h-full flex-col rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-900/60 p-6"
              >
                <div className="mb-3 h-1 w-14 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" />
                <h3 className="text-lg font-semibold text-slate-100">{project.title}</h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-indigo-300">
                  {project.role}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 text-[0.7rem] font-semibold text-slate-100">
                    {project.metric}
                  </span>
                  {"caseStudyHref" in project ? (
                    <a
                      href={project.caseStudyHref}
                      className="text-[0.7rem] font-semibold text-indigo-300 underline decoration-indigo-300/30 underline-offset-4 transition-colors hover:text-indigo-200 hover:decoration-indigo-200/60"
                    >
                      Read case study
                    </a>
                  ) : null}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex gap-3 text-sm">
                  <a className="font-medium text-indigo-300 hover:text-indigo-200" href={project.demo}>
                    Live Demo
                  </a>
                  <a className="font-medium text-indigo-300 hover:text-indigo-200" href={project.github}>
                    GitHub
                  </a>
                </div>
                <div className="mt-5 grid gap-4 border-t border-slate-800 pt-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-indigo-300">Process</p>
                    <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-300">
                      {project.process.map((step) => (
                        <li key={step}>• {step}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-indigo-300">Results</p>
                    <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-300">
                      {project.results.map((result) => (
                        <li key={result}>• {result}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {adminAuthed ? (
          <section id="recent-submissions" className="reveal scroll-mt-24 pt-16">
            <h2 className="section-title">Recent Contact Submissions (Admin)</h2>
            <p className="section-subtitle mt-3">
              Latest records from the <code className="text-slate-200">contact_submissions</code> collection.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-slate-800 text-slate-300">
                  <tr>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Subject</th>
                  </tr>
                </thead>
                <tbody>
                  {recentSubmissions.map((item) => (
                    <tr key={item._id.toString()} className="border-b border-slate-800/70">
                      <td className="px-4 py-3 text-slate-400">
                        {item.createdAt ? new Date(item.createdAt).toLocaleString() : "-"}
                      </td>
                      <td className="px-4 py-3">{item.name || "-"}</td>
                      <td className="px-4 py-3">{item.email || "-"}</td>
                      <td className="px-4 py-3">{item.subject || "-"}</td>
                    </tr>
                  ))}
                  {recentSubmissions.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-5 text-center text-slate-400">
                        No submissions found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        <section id="skills" className="reveal scroll-mt-24 pt-16">
          <h2 className="section-title">Skills</h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 py-3">
            <div className="language-track">
              {[...languageTicker, ...languageTicker].map((language, idx) => (
                <span
                  key={`${language}-${idx}`}
                  className="rounded-full border border-slate-700 bg-slate-800/80 px-4 py-1 text-xs font-medium text-slate-200"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                className="stagger-item hover-lift rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="space-y-10 pt-16 sm:space-y-12">
          <ServiceCharges />
          <SkillsHighlights />
          <CaseStudies />
          <Creations />
          <Achievements />
        </div>

        <section id="education" className="reveal scroll-mt-24 pt-16">
          <h2 className="section-title">Education</h2>
          <Image
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80"
            alt="University campus building representing education"
            width={1400}
            height={520}
            className="section-banner"
          />
          <p className="section-subtitle mt-3">
            Academic foundation that shaped my engineering approach across software systems and data.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {education.map((item) => (
              <article
                key={item.school}
                className="stagger-item hover-lift rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <h3 className="text-lg font-semibold text-slate-100">{item.school}</h3>
                <p className="mt-1 text-sm text-indigo-300">{item.degree}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">{item.location}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.details}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="testimonials" className="reveal scroll-mt-24 pt-16">
          <h2 className="section-title">Testimonials</h2>
          <Image
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80"
            alt="Professionals in a meeting discussing collaboration"
            width={1400}
            height={520}
            className="section-banner"
          />
          <p className="section-subtitle mt-3">
            Feedback from leadership and collaborators on delivery quality and engineering impact.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {testimonials.map((item) => (
              <article
                key={`${item.name}-${item.company}`}
                className="stagger-item hover-lift rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <p className="text-sm leading-relaxed text-slate-200">&ldquo;{item.quote}&rdquo;</p>
                <div className="mt-5 border-t border-slate-800 pt-4">
                  <p className="text-sm font-semibold text-slate-100">{item.name}</p>
                  <p className="text-xs uppercase tracking-wide text-indigo-300">{item.company}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="blog" className="reveal scroll-mt-24 pt-16">
          <h2 className="section-title">Blog</h2>
          <Image
            src="https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1400&q=80"
            alt="Notebook and laptop representing technical writing"
            width={1400}
            height={520}
            className="section-banner"
          />
          <p className="section-subtitle mt-3">
            Technical writing on systems engineering, delivery practices, and lessons from production work.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.title}
                className="stagger-item hover-lift rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <p className="text-xs uppercase tracking-wide text-indigo-300">
                  {post.date} · {post.readTime}
                </p>
                <h3 className="mt-3 text-base font-semibold text-slate-100">{post.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{post.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="insights" className="reveal scroll-mt-24 pt-16">
          <h2 className="section-title">Industry Insights</h2>
          <Image
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80"
            alt="Analytics dashboard representing industry trends and insights"
            width={1400}
            height={520}
            className="section-banner"
          />
          <p className="section-subtitle mt-3">
            Observations on where software engineering and AI product delivery are heading.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {industryInsights.map((item) => (
              <article
                key={item.title}
                className="stagger-item hover-lift rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <h3 className="text-base font-semibold text-slate-100">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.insight}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="press-mentions" className="reveal scroll-mt-24 pt-16">
          <h2 className="section-title">
            Press Mentions & Features
          </h2>
          <Image
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=80"
            alt="News desk with newspapers representing press features"
            width={1400}
            height={520}
            className="section-banner"
          />
          <p className="section-subtitle mt-3">
            Selected mentions and industry features covering engineering leadership, AI delivery, and scalable systems.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {pressMentions.map((item) => (
              <article
                key={`${item.publication}-${item.title}`}
                className="stagger-item hover-lift rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <p className="text-xs uppercase tracking-wide text-indigo-300">
                  {item.publication} · {item.year}
                </p>
                <h3 className="mt-3 text-base font-semibold text-slate-100">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.blurb}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="personal-projects" className="reveal scroll-mt-24 pt-16">
          <h2 className="section-title">
            Personal Projects & Passion Work
          </h2>
          <Image
            src="https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1400&q=80"
            alt="Creative workstation representing personal projects and experimentation"
            width={1400}
            height={520}
            className="section-banner"
          />
          <p className="section-subtitle mt-3">
            Independent builds that reflect curiosity, long-term learning, and product experimentation outside core role responsibilities.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {passionProjects.map((project) => (
              <article
                key={project.title}
                className="stagger-item hover-lift rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <p className="text-xs uppercase tracking-wide text-indigo-300">{project.type}</p>
                <h3 className="mt-3 text-base font-semibold text-slate-100">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.focus.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="reveal scroll-mt-24 mt-16 rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-900/60 p-8 shadow-[0_30px_60px_-40px_rgba(56,189,248,0.42)] sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div>
              <h2 className="section-title">Let&apos;s Work Together</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                If you are hiring or building a product that needs strong engineering execution, I would love to connect.
              </p>
              <ContactForm />

              <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 text-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">
                  Personal Contact Details
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <p className="text-slate-300">
                    <span className="text-slate-400">Email:</span>{" "}
                    <a className="text-indigo-300 hover:text-indigo-200" href="mailto:shray.sahni@gmail.com">
                      shray.sahni@gmail.com
                    </a>
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400">Phone:</span>{" "}
                    <a className="text-indigo-300 hover:text-indigo-200" href="tel:+919876543210">
                      +91 98765 43210
                    </a>
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400">Location:</span> India
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400">LinkedIn:</span>{" "}
                    <a
                      className="text-indigo-300 hover:text-indigo-200"
                      href="https://www.linkedin.com/in/shray-sahni/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      /in/shray-sahni
                    </a>
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400">Instagram:</span>{" "}
                    <a
                      className="text-indigo-300 hover:text-indigo-200"
                      href="https://www.instagram.com/shraysahni/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @shraysahni
                    </a>
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400">Twitter:</span>{" "}
                    <a
                      className="text-indigo-300 hover:text-indigo-200"
                      href="https://x.com/shraysahni"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @shraysahni
                    </a>
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400">Facebook:</span>{" "}
                    <a
                      className="text-indigo-300 hover:text-indigo-200"
                      href="https://www.facebook.com/shray.sahni"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      /shray.sahni
                    </a>
                  </p>
                  <p className="text-slate-300 sm:col-span-2">
                    <span className="text-slate-400">GitHub:</span>{" "}
                    <a
                      className="text-indigo-300 hover:text-indigo-200"
                      href="https://github.com/shraysahni"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      github.com/shraysahni
                    </a>
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-800 pt-6 text-sm text-slate-400">
                <p className="mb-4">Connect with me</p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-slate-300 transition-colors hover:border-slate-500 hover:text-slate-100"
                      aria-label={link.name}
                    >
                      {link.icon}
                      <span>{link.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="media-frame hidden h-full min-h-[260px] rounded-2xl border border-slate-800 bg-slate-900/80 p-2 sm:block">
              <Image
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                alt="Team collaborating and discussing ideas"
                width={1200}
                height={900}
                className="media-image h-full w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-7 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Shray Sahni. Built with Next.js.</p>
      </footer>
    </div>
  );
}
