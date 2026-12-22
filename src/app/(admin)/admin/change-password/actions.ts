"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { user } from "@/db/auth-schema";
import { auth } from "@/lib/auth";
import { requireUser } from "@/lib/session";

export type FormState = { error?: string };

const passwordSchema = z.object({
  password: z.string().min(12).max(128),
  confirmation: z.string().max(128),
});

export async function changeTemporaryPassword(
  _: FormState,
  form: FormData,
): Promise<FormState> {
  const currentUser = await requireUser(undefined, {
    allowPasswordChange: true,
  });
  if (!currentUser.mustChangePassword) redirect("/admin");

  const parsed = passwordSchema.safeParse({
    password: form.get("password"),
    confirmation: form.get("confirmation"),
  });
  if (!parsed.success)
    return {
      error:
        "Le mot de passe doit contenir entre 12 et 128 caractères.",
    };
  if (parsed.data.password !== parsed.data.confirmation)
    return { error: "Les mots de passe ne correspondent pas." };

  const ctx = await auth.$context;
  const password = await ctx.password.hash(parsed.data.password);
  await ctx.internalAdapter.updatePassword(currentUser.id, password);
  await db
    .update(user)
    .set({ mustChangePassword: false })
    .where(eq(user.id, currentUser.id));

  revalidatePath("/admin", "layout");
  redirect("/admin");
}
