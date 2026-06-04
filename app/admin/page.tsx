import { getMongoClientPromise } from "@/lib/mongodb";
import { isAdminAuthenticated } from "@/lib/admin-auth";

import { AdminSubmissionsTable } from "./AdminSubmissionsTable";
import { LoginForm } from "./LoginForm";
import { LogoutButton } from "./LogoutButton";
import { logoutAdmin } from "./actions";

type ContactSubmission = {
  _id: { toString(): string };
  name?: string;
  email?: string;
  company?: string | null;
  subject?: string;
  message?: string;
  createdAt?: Date | string;
};

type SubmissionView = {
  id: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  createdAt?: string;
};

async function getSubmissions(): Promise<ContactSubmission[]> {
  const client = await getMongoClientPromise();
  const db = client.db(process.env.MONGODB_DB || "portfolio");
  const docs = await db
    .collection<ContactSubmission>("contact_submissions")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
  return docs;
}

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();

  if (!authed) {
    return (
      <main className="mx-auto w-full max-w-xl px-4 py-16 text-slate-100">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8">
          <h1 className="text-2xl font-semibold">Admin Login</h1>
          <p className="mt-2 text-sm text-slate-400">
            Sign in to view all contact submissions.
          </p>
          <LoginForm />
        </div>
      </main>
    );
  }

  const submissions = await getSubmissions();
  const submissionView: SubmissionView[] = submissions.map((item) => ({
    id: item._id.toString(),
    name: item.name ?? "",
    email: item.email ?? "",
    company: item.company ?? "",
    subject: item.subject ?? "",
    message: item.message ?? "",
    createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : undefined,
  }));

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 text-slate-100">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <LogoutButton formAction={logoutAdmin} />
      </div>

      <AdminSubmissionsTable submissions={submissionView} />
    </main>
  );
}

