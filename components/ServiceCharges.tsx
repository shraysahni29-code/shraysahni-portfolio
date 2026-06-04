"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

const hourlyRate = 10_000;

function formatInr(value: number): string {
  return new Intl.NumberFormat("en-IN").format(value);
}

export function ServiceCharges() {
  const [hours, setHours] = useState(10);

  const total = useMemo(() => hours * hourlyRate, [hours]);

  return (
    <section
      id="charges"
      className="reveal scroll-mt-24 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-slate-100">Service Charges</h2>
      <Image
        src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80"
        alt="Billing dashboard and calculator"
        width={1200}
        height={500}
        className="mt-4 h-44 w-full rounded-2xl object-cover"
      />
      <p className="mt-2 text-sm text-slate-300">
        Standard rate is <span className="font-semibold text-slate-100">10,000</span>{" "}
        per hour.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-sm text-slate-400">1 hour</p>
          <p className="mt-1 text-xl font-semibold text-slate-100">
            {formatInr(10_000)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-sm text-slate-400">10 hours</p>
          <p className="mt-1 text-xl font-semibold text-slate-100">
            {formatInr(100_000)}
          </p>
        </div>
      </div>

      <div className="mt-7">
        <label
          htmlFor="charge-hours"
          className="text-sm font-medium text-slate-200"
        >
          Estimate for custom hours: <span className="font-semibold">{hours}</span>
        </label>
        <input
          id="charge-hours"
          type="range"
          min={1}
          max={100}
          value={hours}
          onChange={(event) => setHours(Number(event.target.value))}
          className="mt-3 w-full accent-indigo-500"
        />
        <p className="mt-3 text-sm text-slate-300">
          Estimated charge:{" "}
          <span className="font-semibold text-slate-100">{formatInr(total)}</span>
        </p>
      </div>
    </section>
  );
}
