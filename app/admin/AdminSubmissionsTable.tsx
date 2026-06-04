"use client";

import { useState } from "react";

import { deleteAllSubmissions, deleteSubmission, updateSubmission } from "./actions";

type Submission = {
  id: string;
  createdAt?: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
};

type Props = {
  submissions: Submission[];
};

export function AdminSubmissionsTable({ submissions }: Props) {
  const [editing, setEditing] = useState<Submission | null>(null);

  return (
    <>
      <div className="mb-4 flex justify-end">
        <form action={deleteAllSubmissions}>
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-full border border-red-800/70 bg-red-950/40 px-5 text-sm text-red-200 hover:border-red-600"
            onClick={(event) => {
              const confirmed = window.confirm(
                "Are you sure you want to delete ALL contact submissions?",
              );
              if (!confirmed) {
                event.preventDefault();
              }
            }}
          >
            Delete All Submissions
          </button>
        </form>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-slate-300">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Message</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((item) => (
              <tr key={item.id} className="border-b border-slate-800/70 align-top">
                <td className="px-4 py-3 text-slate-400">
                  {item.createdAt ? new Date(item.createdAt).toLocaleString() : "-"}
                </td>
                <td className="px-4 py-3">{item.name || "-"}</td>
                <td className="px-4 py-3">{item.email || "-"}</td>
                <td className="px-4 py-3">{item.company || "-"}</td>
                <td className="px-4 py-3">{item.subject || "-"}</td>
                <td className="max-w-[26rem] px-4 py-3 text-slate-300">{item.message || "-"}</td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditing(item)}
                      className="inline-flex h-8 items-center justify-center rounded-full border border-slate-700 px-4 text-xs text-slate-200 hover:border-slate-500"
                    >
                      Edit
                    </button>
                    <form action={deleteSubmission}>
                      <input type="hidden" name="id" value={item.id} />
                      <input type="hidden" name="subject" value={item.subject} />
                      <button
                        type="submit"
                        className="inline-flex h-8 items-center justify-center rounded-full border border-red-800/70 bg-red-950/35 px-4 text-xs text-red-200 hover:border-red-600"
                        onClick={(event) => {
                          const confirmed = window.confirm(
                            `Delete this submission${item.subject ? ` (${item.subject})` : ""}?`,
                          );
                          if (!confirmed) {
                            event.preventDefault();
                          }
                        }}
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {submissions.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-slate-400">
                  No submissions found in contact_submissions.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {editing ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/75 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Edit Contact Submission</h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-md px-2 py-1 text-slate-300 hover:bg-slate-800"
              >
                Close
              </button>
            </div>
            <form
              action={async (formData: FormData) => {
                await updateSubmission(formData);
                setEditing(null);
              }}
              className="space-y-3"
            >
              <input type="hidden" name="id" value={editing.id} />
              <label className="block text-sm text-slate-300">
                Name
                <input
                  name="name"
                  defaultValue={editing.name}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-sm text-slate-300">
                Email
                <input
                  type="email"
                  name="email"
                  defaultValue={editing.email}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-sm text-slate-300">
                Company
                <input
                  name="company"
                  defaultValue={editing.company}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-sm text-slate-300">
                Subject
                <input
                  name="subject"
                  defaultValue={editing.subject}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-sm text-slate-300">
                Message
                <textarea
                  name="message"
                  defaultValue={editing.message}
                  required
                  rows={6}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                />
              </label>
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-full bg-indigo-500 px-5 text-sm font-medium text-white hover:bg-indigo-400"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}

