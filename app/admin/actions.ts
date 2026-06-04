"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ObjectId } from "mongodb";

import {
  clearAdminSession,
  createAdminSession,
  isAdminAuthenticated,
  validateAdminCredentials,
} from "@/lib/admin-auth";
import { getMongoClientPromise } from "@/lib/mongodb";

export type AdminLoginState = { error?: string } | null;

export async function loginAdmin(
  _prevState: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();

  if (!email || !phone || !password) {
    return { error: "Please enter email, phone number, and password." };
  }

  if (!validateAdminCredentials(email, phone, password)) {
    return { error: "Invalid admin credentials." };
  }

  await createAdminSession();
  redirect("/admin");
}

export async function logoutAdmin(): Promise<void> {
  await clearAdminSession();
  redirect("/admin");
}

async function ensureAdmin(): Promise<void> {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    throw new Error("Unauthorized admin action.");
  }
}

export async function deleteAllSubmissions(): Promise<void> {
  await ensureAdmin();
  const client = await getMongoClientPromise();
  const db = client.db(process.env.MONGODB_DB || "portfolio");
  await db.collection("contact_submissions").deleteMany({});
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function updateSubmission(formData: FormData): Promise<void> {
  await ensureAdmin();

  const id = String(formData.get("id") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const companyRaw = String(formData.get("company") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!id || !ObjectId.isValid(id)) {
    throw new Error("Invalid submission id.");
  }
  if (!name || !email || !subject || !message) {
    throw new Error("Name, email, subject, and message are required.");
  }

  const client = await getMongoClientPromise();
  const db = client.db(process.env.MONGODB_DB || "portfolio");
  await db.collection("contact_submissions").updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        name,
        email,
        company: companyRaw || null,
        subject,
        message,
        updatedAt: new Date(),
      },
    },
  );

  revalidatePath("/admin");
  revalidatePath("/");
}

export async function deleteSubmission(formData: FormData): Promise<void> {
  await ensureAdmin();
  const id = String(formData.get("id") ?? "").trim();
  if (!id || !ObjectId.isValid(id)) {
    throw new Error("Invalid submission id.");
  }

  const client = await getMongoClientPromise();
  const db = client.db(process.env.MONGODB_DB || "portfolio");
  await db.collection("contact_submissions").deleteOne({ _id: new ObjectId(id) });

  revalidatePath("/admin");
  revalidatePath("/");
}

