import Image from "next/image";

const achievements = [
  "15+ years in software engineering across Amazon and Google.",
  "Delivered scalable backend and data systems for global products.",
  "Built AI-focused product concepts spanning wearables and robotics.",
] as const;

export function Achievements() {
  return (
    <section
      id="achievements"
      className="reveal scroll-mt-24 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-slate-100">Achievements</h2>
      <Image
        src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80"
        alt="Team celebrating project milestone"
        width={1200}
        height={500}
        className="mt-4 h-44 w-full rounded-2xl object-cover"
      />
      <ul className="mt-6 space-y-3">
        {achievements.map((item) => (
          <li
            key={item}
            className="rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-300"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
