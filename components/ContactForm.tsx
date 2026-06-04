"use client";

import { useActionState } from "react";

import { submitContact, type ContactState } from "@/app/contact-action";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 shadow-sm outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass = "text-sm font-medium text-slate-200";

export function ContactForm() {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(submitContact, null);

  if (state?.ok) {
    return (
      <div
        className="rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-4 text-sm text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-100"
        role="status"
      >
        <p className="font-medium">Message saved</p>
        <p className="mt-1 text-emerald-800/90">
          Thanks for reaching out. Your contact request has been stored in MongoDB and I&apos;ll get
          back to you as soon as I can.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="mt-8 flex max-w-xl flex-col gap-5">
      {state?.error ? (
        <div
          className="rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-sm text-red-900"
          role="alert"
        >
          {state.error}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label className={labelClass} htmlFor="contact-name">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            required
            autoComplete="name"
            className={fieldClass}
            disabled={pending}
            id="contact-name"
            name="name"
            placeholder="Your name"
            type="text"
          />
        </div>
        <div className="sm:col-span-1">
          <label className={labelClass} htmlFor="contact-email">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            required
            autoComplete="email"
            className={fieldClass}
            disabled={pending}
            id="contact-email"
            name="email"
            placeholder="you@company.com"
            type="email"
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="contact-company">
          Company <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <input
          autoComplete="organization"
          className={fieldClass}
          disabled={pending}
          id="contact-company"
          name="company"
          placeholder={"Where you're hiring from"}
          type="text"
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="contact-subject">
          Subject <span className="text-red-500">*</span>
        </label>
        <input
          required
          className={fieldClass}
          disabled={pending}
          id="contact-subject"
          name="subject"
          placeholder="Role, project, or reason for writing"
          type="text"
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="contact-message">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          required
          className={`${fieldClass} min-h-[140px] resize-y`}
          disabled={pending}
          id="contact-message"
          name="message"
          placeholder="A few sentences about the opportunity or how I can help."
          rows={6}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          className="inline-flex h-11 items-center justify-center rounded-full bg-indigo-500 px-6 text-sm font-medium text-slate-50 shadow-sm transition-colors hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:pointer-events-none disabled:opacity-50"
          disabled={pending}
          type="submit"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
