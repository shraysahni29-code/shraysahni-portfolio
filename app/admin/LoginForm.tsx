"use client";

import { useActionState } from "react";

import { type AdminLoginState, loginAdmin } from "./actions";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 shadow-sm outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<AdminLoginState, FormData>(loginAdmin, null);

  return (
    <form action={formAction} className="mt-6 space-y-4">
      {state?.error ? (
        <p className="rounded-lg border border-red-800/50 bg-red-950/40 px-3 py-2 text-sm text-red-200">
          {state.error}
        </p>
      ) : null}

      <label className="block text-sm text-slate-300">
        Email
        <input name="email" type="email" required className={fieldClass} />
      </label>

      <label className="block text-sm text-slate-300">
        Phone Number
        <input name="phone" type="text" required className={fieldClass} />
      </label>

      <label className="block text-sm text-slate-300">
        Password
        <input name="password" type="password" required className={fieldClass} />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 items-center justify-center rounded-full bg-indigo-500 px-6 text-sm font-medium text-white transition hover:bg-indigo-400 disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign in to Admin"}
      </button>
    </form>
  );
}

