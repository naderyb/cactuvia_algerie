import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "@/lib/auth";

export type Role = "admin" | "gestionnaire";

export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

/** À appeler dans CHAQUE page et action de l’admin : un layout seul ne protège pas. */
export async function requireUser(
  role?: Role,
  options: { allowPasswordChange?: boolean } = {},
) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  if (session.user.mustChangePassword && !options.allowPasswordChange)
    redirect("/admin/change-password");
  if (role && session.user.role !== role) redirect("/admin");
  return session.user;
}
