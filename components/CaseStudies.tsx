import Image from "next/image";

const caseStudies = [
  {
    title: "High-throughput Order Service",
    outcome: "Reduced API latency by 38% and improved reliability under peak traffic.",
  },
  {
    title: "AI-assisted Wearable Experience",
    outcome: "Built prototype flows for context-aware prompts and voice interactions.",
  },
  {
    title: "Data Platform Modernization",
    outcome: "Standardized event pipelines and improved analytics freshness for teams.",
  },
] as const;

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="reveal scroll-mt-24 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-slate-100">Case Studies</h2>
      <Image
        src="https://images.unsplash.com/photo-1551281044-8b2d7f3a8f0b?auto=format&fit=crop&w=1200&q=80"
        alt="Analytics charts representing project outcomes"
        width={1200}
        height={500}
        className="mt-4 h-44 w-full rounded-2xl object-cover"
      />
      <p className="mt-2 text-sm text-slate-300">
        Snapshot of project outcomes and technical impact.
      </p>

      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {caseStudies.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-slate-700"
          >
            <h3 className="text-base font-semibold text-slate-100">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {item.outcome}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
