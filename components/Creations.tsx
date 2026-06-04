import Image from "next/image";

const creations = [
  {
    title: "DoomBots",
    company: "Amazon",
    summary:
      "Autonomous assistant bots focused on workflow automation, safety checks, and real-time task orchestration.",
  },
  {
    title: "AI Glasses",
    company: "Rabanne",
    summary:
      "Wearable AI concept for contextual recommendations, voice guidance, and style-aware interactions.",
  },
  {
    title: "AI Dogs",
    company: "Microsoft",
    summary:
      "Robotic AI companion prototypes for interactive learning, environmental sensing, and natural feedback loops.",
  },
] as const;

export function Creations() {
  return (
    <section
      id="creations"
      className="reveal scroll-mt-24 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-slate-100">Creations</h2>
      <Image
        src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80"
        alt="Futuristic robotics and AI concept scene"
        width={1200}
        height={500}
        className="mt-4 h-44 w-full rounded-2xl object-cover"
      />
      <p className="mt-2 max-w-2xl text-sm text-slate-300">
        Selected concept builds and product explorations across robotics, wearables, and applied AI.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {creations.map((item) => (
          <article
            key={`${item.company}-${item.title}`}
            className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-slate-700"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-300">
              {item.company}
            </p>
            <h3 className="mt-2 text-lg font-semibold text-slate-100">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {item.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
