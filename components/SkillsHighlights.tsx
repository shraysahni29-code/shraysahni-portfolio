import Image from "next/image";

const skills = [
  { name: "Python", level: "Advanced" },
  { name: "JavaScript", level: "Advanced" },
  { name: "Java", level: "Advanced" },
  { name: "C++", level: "Intermediate" },
  { name: "SQL", level: "Advanced" },
  { name: "MongoDB", level: "Advanced" },
] as const;

export function SkillsHighlights() {
  return (
    <section
      id="skill-highlights"
      className="reveal scroll-mt-24 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-slate-100">Skill Highlights</h2>
      <Image
        src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80"
        alt="Developer workstation with code on screen"
        width={1200}
        height={500}
        className="mt-4 h-44 w-full rounded-2xl object-cover"
      />
      <p className="mt-2 text-sm text-slate-300">
        Core technologies I use most in production and consulting work.
      </p>

      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-700"
          >
            <p className="text-sm font-semibold text-slate-100">{skill.name}</p>
            <p className="mt-1 text-xs text-slate-400">{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
