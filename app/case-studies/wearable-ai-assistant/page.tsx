import Link from "next/link";

export default function WearableAICaseStudy() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-14 text-slate-100">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">Case Study</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">Wearable AI Assistant Prototype</h1>
        <p className="mt-4 text-slate-300">
          A voice-first, context-aware prototype designed to validate workflows and practical product constraints.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">Problem</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Early concept demos felt impressive but didn’t translate into a usable, reliable wearable experience.
              The goal was to validate realistic interaction patterns.
            </p>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">Constraints</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
              <li>- Voice-first UX with limited attention budget</li>
              <li>- Context changes rapidly; wrong prompts feel intrusive</li>
              <li>- Prototype needed fast iteration with measurable tests</li>
            </ul>
          </section>
        </div>

        <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/40 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">My role</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Product engineering across interaction design, prototype implementation, and evaluation loops with target
            users; focused on making the experience practical and testable.
          </p>
        </section>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">Approach</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
              <li>- Mapped key journeys: capture intent → confirm → execute → recover</li>
              <li>- Iterated prompt timing and tone to reduce interruptions</li>
              <li>- Built lightweight evaluation tasks to measure completion and confusion</li>
            </ul>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">Results</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
              <li>- Increased task completion across test scenarios</li>
              <li>- Improved relevance of prompts via context-aware flow design</li>
              <li>- Produced a clear productization plan and risk map</li>
            </ul>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full border border-slate-700 px-6 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}

