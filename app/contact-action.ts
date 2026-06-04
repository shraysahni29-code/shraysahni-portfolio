"use server";

import { getMongoClientPromise } from "@/lib/mongodb";

export type ContactState =
  | { ok: true }
  | { ok?: false; error: string }
  | null;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 2) {
    return { error: "Please enter your name." };
  }
  if (!isValidEmail(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (subject.length < 3) {
    return { error: "Please add a subject line." };
  }
  if (message.length < 20) {
    return { error: "Please write a bit more in your message (at least 20 characters)." };
  }

  try {
    const client = await getMongoClientPromise();
    const db = client.db(process.env.MONGODB_DB || "portfolio");
    await db.collection("contact_submissions").insertOne({
      name,
      email,
      company: company || null,
      subject,
      message,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Failed to save contact submission to MongoDB:", error);
    const reason =
      error instanceof Error ? error.message : "Unexpected MongoDB connection failure.";
    return {
      error: `Could not save to MongoDB: ${reason}`,
    };
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return { ok: true };
  }

  const bodyLines = [
    `From: ${name} <${email}>`,
    company ? `Organization: ${company}` : null,
    "",
    message,
  ].filter((line) => line !== null);

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `[Portfolio contact] ${subject}`,
      name,
      email,
      message: bodyLines.join("\n"),
      replyto: email,
    }),
  });

  const data = (await res.json()) as { success?: boolean; message?: string };
  if (!res.ok || !data.success) {
    return {
      error: data.message || "Something went wrong. Please try again or email me directly.",
    };
  }

  return { ok: true };
}
