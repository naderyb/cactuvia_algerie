"use server";

import { randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { user } from "@/db/auth-schema";
import { auth } from "@/lib/auth";
import { requireUser } from "@/lib/session";

export type FormState = {
  error?: string;
  email?: string;
  temporaryPassword?: string;
};

const createUserSchema = z.object({
  name: z.string().trim().min(1, "Le nom est obligatoire.").max(100),
  email: z
    .string()
    .trim()
    .max(254, "Adresse e-mail trop longue.")
    .email("Adresse e-mail invalide.")
    .transform((value) => value.toLowerCase()),
  role: z.enum(["admin", "gestionnaire"]),
});

export async function createStaffUser(
  _: FormState,
  form: FormData,
): Promise<FormState> {
  await requireUser("admin");

  const parsed = createUserSchema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    role: form.get("role"),
  });
  if (!parsed.success)
    return { error: parsed.error.issues.map((issue) => issue.message).join(" ") };

  const { name, email, role } = parsed.data;
  const ctx = await auth.$context;
  if (await ctx.internalAdapter.findUserByEmail(email))
    return { error: "Un compte utilise déjà cette adresse e-mail." };

  const temporaryPassword = randomBytes(18).toString("base64url");
  const password = await ctx.password.hash(temporaryPassword);
  const created = await ctx.internalAdapter.createUser(
    {
      name,
      email,
      emailVerified: true,
      role,
      mustChangePassword: true,
    },
    { method: "admin" },
  );
  await ctx.internalAdapter.linkAccount({
    userId: created.id,
    providerId: "credential",
    accountId: created.id,
    password,
  });

  revalidatePath("/admin/utilisateurs");
  return { email, temporaryPassword };
}
