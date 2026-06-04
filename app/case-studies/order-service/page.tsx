import Link from "next/link";

export default function OrderServiceCaseStudy() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-14 text-slate-100">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">Case Study</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">High‑Throughput Order Service</h1>
        <p className="mt-4 text-slate-300">
          A backend service redesign focused on latency, reliability, and operability under peak traffic.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">Problem</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Peak traffic created p95 latency spikes and occasional reliability degradation. Teams needed predictable
              performance with clear operational signals.
            </p>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">Constraints</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
              <li>- High QPS under variable traffic patterns</li>
              <li>- Strict latency SLO expectations</li>
              <li>- Minimal risk rollout with observability first</li>
            </ul>
          </section>
        </div>

        <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/40 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">My role</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Lead engineer across diagnosis, design, implementation, and rollout; collaborated with product and infra
            partners to align constraints and success metrics.
          </p>
        </section>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">Approach</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
              <li>- Traced hot paths, identified expensive query patterns, and removed redundant work</li>
              <li>- Added caching for high-frequency reads and tuned indexes</li>
              <li>- Built dashboards/alerts to enforce SLOs during rollout</li>
            </ul>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-300">Results</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
              <li>- p95 latency reduced by 38% under peak traffic</li>
              <li>- Reliability improved during high-load windows</li>
              <li>- Faster incident response via clearer telemetry</li>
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

